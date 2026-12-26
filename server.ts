import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AnalyzeRequestSchema, AnalyzeUrlRequestSchema } from './shared/types.ts';
import {
  AnalysisPipelineError,
  DEFAULT_GEMINI_MODEL,
  ModelValidationError,
  runIntelligencePipeline,
} from './server/geminiAnalyzer.ts';
import { getServerErrorMessage, resolveLanguage } from './server/i18n.ts';
import {
  ConcurrencyGate,
  parsePositiveIntEnv,
  resolveTrustProxy,
  SlidingWindowRateLimiter,
} from './server/security.ts';
import { analyzeUrlStatically } from './server/urlAnalyzer.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT ?? 3000);
const isProduction = process.env.NODE_ENV === 'production';

const app = express();
// Never blindly trust all forwarded headers. Defaults to 1 hop in production and false in dev.
app.set('trust proxy', resolveTrustProxy(process.env.TRUST_PROXY, process.env.NODE_ENV));
app.disable('x-powered-by');

// Safe HTTP response headers (do not set X-Frame-Options: DENY since AI Studio renders in an iframe)
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

app.use(express.json({ limit: '256kb' }));

// Convert body-parser JSON syntax & size errors into localized JSON (never raw HTML)
app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
  if (!err) return next();
  const lang = resolveLanguage((req.body as { language?: unknown } | undefined)?.language);
  const type =
    typeof err === 'object' && err !== null && 'type' in err
      ? String((err as { type?: unknown }).type)
      : '';
  if (type === 'entity.too.large') {
    res.status(413).json({
      error: getServerErrorMessage(lang, 'PAYLOAD_TOO_LARGE'),
      errorCode: 'PAYLOAD_TOO_LARGE',
    });
    return;
  }
  if (err instanceof SyntaxError && type === 'entity.parse.failed') {
    res.status(400).json({
      error: getServerErrorMessage(lang, 'MALFORMED_JSON'),
      errorCode: 'MALFORMED_JSON',
    });
    return;
  }
  next(err);
});

const analyzeRateLimitPerMin = parsePositiveIntEnv(process.env.ANALYZE_RATE_LIMIT_PER_MIN, 20, 1, 1000);
const globalAnalyzeLimitPerMin = parsePositiveIntEnv(process.env.GLOBAL_ANALYZE_LIMIT_PER_MIN, 120, 1, 10_000);
const urlRateLimitPerMin = parsePositiveIntEnv(process.env.URL_RATE_LIMIT_PER_MIN, 45, 1, 5000);
const maxConcurrentAnalyses = parsePositiveIntEnv(process.env.MAX_CONCURRENT_ANALYSES, 6, 1, 100);

const analyzeLimiter = new SlidingWindowRateLimiter({
  maxPerKey: analyzeRateLimitPerMin,
  maxGlobal: globalAnalyzeLimitPerMin,
  windowMs: 60_000,
  maxTrackedKeys: 10_000,
});

const urlLimiter = new SlidingWindowRateLimiter({
  maxPerKey: urlRateLimitPerMin,
  windowMs: 60_000,
  maxTrackedKeys: 10_000,
});

const analysisGate = new ConcurrencyGate(maxConcurrentAnalyses);

const limiterCleanup = setInterval(() => {
  analyzeLimiter.prune();
  urlLimiter.prune();
}, 60_000);
limiterCleanup.unref();

function makeRateLimitMiddleware(limiter: SlidingWindowRateLimiter) {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const decision = limiter.check(ip);
    if (!decision.allowed) {
      const lang = resolveLanguage((req.body as { language?: unknown } | undefined)?.language);
      res.setHeader('Retry-After', String(decision.retryAfterSeconds));
      res.status(429).json({
        error: getServerErrorMessage(lang, 'RATE_LIMITED'),
        errorCode: 'RATE_LIMITED',
      });
      return;
    }
    res.setHeader('X-RateLimit-Remaining', String(decision.remainingIp));
    next();
  };
}

const analyzeRateMiddleware = makeRateLimitMiddleware(analyzeLimiter);
const urlRateMiddleware = makeRateLimitMiddleware(urlLimiter);

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    model: process.env.GEMINI_MODEL ?? DEFAULT_GEMINI_MODEL,
    inFlightAnalyses: analysisGate.inFlight,
    maxConcurrentAnalyses: analysisGate.limit,
  });
});

app.post('/api/analyze', analyzeRateMiddleware, async (req, res) => {
  const lang = resolveLanguage((req.body as { language?: unknown } | undefined)?.language);
  const parsed = AnalyzeRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    const rawText =
      typeof (req.body as { text?: unknown } | undefined)?.text === 'string'
        ? (req.body as { text: string }).text.trim()
        : '';
    const code =
      rawText.length > 12_000
        ? 'TEXT_TOO_LONG'
        : rawText.length < 10
          ? 'TEXT_TOO_SHORT'
          : 'INVALID_REQUEST';
    res.status(400).json({
      error: getServerErrorMessage(lang, code),
      errorCode: code,
    });
    return;
  }

  const releaseSlot = analysisGate.tryAcquire();
  if (!releaseSlot) {
    res.setHeader('Retry-After', '5');
    res.status(503).json({
      error: getServerErrorMessage(parsed.data.language, 'SERVER_BUSY'),
      errorCode: 'SERVER_BUSY',
    });
    return;
  }

  const requestStartMs = Date.now();
  try {
    const result = await runIntelligencePipeline({
      text: parsed.data.text,
      category: parsed.data.category,
      language: parsed.data.language,
    });
    res.json(result);
  } catch (err) {
    const durationMs = Date.now() - requestStartMs;
    // Log only operational error class/code, schema paths, and timing — never user-submitted text or secrets
    if (err instanceof ModelValidationError) {
      const issueDetail =
        err.issues.length > 0
          ? ` [${err.issues.map((i) => `${i.path}:${i.code}`).join(', ')}]`
          : '';
      console.error(`[RedFlag API] analyze failed: ${err.code}${issueDetail} (${durationMs}ms)`);
      res.status(502).json({
        error: getServerErrorMessage(parsed.data.language, err.code),
        errorCode: err.code,
      });
      return;
    }
    if (err instanceof AnalysisPipelineError) {
      const statusMap: Record<AnalysisPipelineError['code'], number> = {
        MISSING_API_KEY: 503,
        UPSTREAM_AUTH: 502,
        UPSTREAM_RATE_LIMIT: 429,
        UPSTREAM_QUOTA_EXHAUSTED: 429,
        UPSTREAM_TIMEOUT: 504,
        UPSTREAM_MODEL_ERROR: 502,
      };
      if (err.retryAfterMs && err.retryAfterMs > 0) {
        res.setHeader('Retry-After', String(Math.ceil(err.retryAfterMs / 1000)));
      }
      console.error(`[RedFlag API] analyze failed: ${err.code} (${durationMs}ms)`);
      res.status(statusMap[err.code] ?? 502).json({
        error: getServerErrorMessage(parsed.data.language, err.code),
        errorCode: err.code,
      });
      return;
    }
    console.error(`[RedFlag API] unexpected analyze error (${durationMs}ms)`);
    res.status(500).json({
      error: getServerErrorMessage(parsed.data.language, 'INTERNAL_ERROR'),
      errorCode: 'INTERNAL_ERROR',
    });
  } finally {
    releaseSlot();
  }
});

app.post('/api/analyze-url', urlRateMiddleware, (req, res) => {
  const lang = resolveLanguage((req.body as { language?: unknown } | undefined)?.language);
  const parsed = AnalyzeUrlRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: getServerErrorMessage(lang, 'INVALID_REQUEST'),
      errorCode: 'INVALID_REQUEST',
    });
    return;
  }
  const result = analyzeUrlStatically(parsed.data.url, parsed.data.language);
  res.json(result);
});

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (req, res) => {
        if (req.path.startsWith('/api/')) {
          res.status(404).json({ error: 'API route not found' });
          return;
        }
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`RedFlag AI server listening on http://0.0.0.0:${PORT}`);
  });

  const shutdown = () => {
    clearInterval(limiterCleanup);
    server.close(() => {
      process.exit(0);
    });
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

startServer().catch((err) => {
  console.error('Failed to start RedFlag AI server:', err);
  process.exit(1);
});
