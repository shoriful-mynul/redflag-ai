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
import { analyzeUrlStatically } from './server/urlAnalyzer.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT ?? 3000);
const isProduction = process.env.NODE_ENV === 'production';

const app = express();
app.set('trust proxy', true);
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

// In-memory sliding-window IP rate limiter (single-instance MVP)
function createRateLimiter(maxRequests: number, windowMs: number) {
  const buckets = new Map<string, number[]>();

  const cleanup = setInterval(() => {
    const cutoff = Date.now() - windowMs;
    for (const [ip, hits] of buckets.entries()) {
      const fresh = hits.filter((t) => t > cutoff);
      if (fresh.length === 0) buckets.delete(ip);
      else buckets.set(ip, fresh);
    }
  }, windowMs);
  cleanup.unref();

  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const cutoff = now - windowMs;
    const recent = (buckets.get(ip) ?? []).filter((t) => t > cutoff);
    if (recent.length >= maxRequests) {
      const lang = resolveLanguage((req.body as { language?: unknown } | undefined)?.language);
      res.status(429).json({
        error: getServerErrorMessage(lang, 'RATE_LIMITED'),
        errorCode: 'RATE_LIMITED',
      });
      return;
    }
    recent.push(now);
    buckets.set(ip, recent);
    next();
  };
}

const analyzeLimiter = createRateLimiter(20, 60_000);
const urlLimiter = createRateLimiter(45, 60_000);

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    model: process.env.GEMINI_MODEL ?? DEFAULT_GEMINI_MODEL,
  });
});

app.post('/api/analyze', analyzeLimiter, async (req, res) => {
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

  try {
    const result = await runIntelligencePipeline({
      text: parsed.data.text,
      category: parsed.data.category,
      language: parsed.data.language,
    });
    res.json(result);
  } catch (err) {
    // Log only operational error class/code — never user-submitted text or secrets
    if (err instanceof ModelValidationError) {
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
        UPSTREAM_TIMEOUT: 504,
        UPSTREAM_MODEL_ERROR: 502,
      };
      console.error(`[RedFlag API] analyze failed: ${err.code}`);
      res.status(statusMap[err.code] ?? 502).json({
        error: getServerErrorMessage(parsed.data.language, err.code),
        errorCode: err.code,
      });
      return;
    }
    console.error('[RedFlag API] unexpected analyze error');
    res.status(500).json({
      error: getServerErrorMessage(parsed.data.language, 'INTERNAL_ERROR'),
      errorCode: 'INTERNAL_ERROR',
    });
  }
});

app.post('/api/analyze-url', urlLimiter, (req, res) => {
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
