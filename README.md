# RedFlag AI

> **Think Before You Trust.**  
> Evidence-first, multilingual digital trust and scam indicator analysis platform.

RedFlag AI helps students, job seekers, and everyday internet users inspect suspicious scholarship notices, internship/job offers, emails, SMS/messaging threads, and URLs before paying money, clicking links, or sharing sensitive documents.

---

## Key Features

- **Evidence-First Analysis Workspace**: Paste suspicious text, choose a category (scholarship, internship/job, email/SMS, social/messaging, or general), and select an explanation language (**English**, **Bengali**, or **Urdu** with full RTL layout).
- **Verbatim Quote Grounding**: Every AI-extracted indicator must match an exact substring from your original text (preserving its original language and script). Ungrounded quotes, placeholders, and duplicates are rejected before scoring.
- **Deterministic Heuristic Risk Scoring (0–100)**: Gemini never selects the final score. Server-side rules apply documented base weights, severity multipliers, family caps, and deduplication discounts. Missing information adds **0** risk points.
- **Static, SSRF-Safe URL Intelligence**: Offline syntax inspection powered by `tldts` (Public Suffix List–aware). Detects lookalike/leetspeak domains, subdomain spoofing, `@` authority tricks, punycode/mixed scripts, alternative IP encodings, dangerous schemes, and internal/metadata IP ranges without ever fetching or resolving the URL.
- **Multilingual Safety Center**: Seven practical scam-literacy guides with interactive verification checklists in English, Bengali, and Urdu.
- **Fictional Demonstration Cases**: Four clearly labeled fictional samples—three suspicious (scholarship fraud, fake internship, phishing SMS) and one legitimate scholarship comparison baseline—all executed through the live server-side pipeline.

---

## Architecture

```
Browser (React 19 + Vite + Tailwind CSS v4)
   │  POST /api/analyze       (text, category, language)
   │  POST /api/analyze-url   (url, language)
   │  GET  /api/health
   ▼
Express Server (server.ts -> compiled to server.js in production)
   ├── Configurable trust proxy, security headers, 256 KB body limit
   ├── Bounded per-IP & global sliding-window rate limits + concurrency gate
   ├── server/promptGuard.ts    — control/bidi char stripping & nonce delimiter framing
   ├── server/geminiAnalyzer.ts — server-side @google/genai Interactions API (GEMINI_API_KEY)
   ├── server/validator.ts      — strict JSON + Zod schema + UTF-16 verbatim quote grounding
   ├── server/riskEngine.ts     — deterministic heuristic scorer (v1.1)
   └── server/urlAnalyzer.ts    — static PSL-aware (tldts) URL inspector (url-v1.2)
```

---

## Local Setup

### Prerequisites
- **Node.js**: `>=22.12.0 <25`
- **Bun**: recommended for lockfile-verified installs (`bun.lock`)
- A **Google Gemini API key** (configured server-side via environment variables)

### Install & Run

```bash
# Install dependencies using the repository lockfile
bun install --frozen-lockfile

# Configure environment variables
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY

# Development server (Express + Vite middleware on port 3000)
bun run dev
```

### Production Build & Start

```bash
# Builds client assets to dist/ and bundles server.ts to server.js
bun run build

# Runs the compiled production server
NODE_ENV=production bun run start
```

### Checks & Tests

```bash
bun run test    # Offline Node test runner suites (prompt guard, validator, risk engine, URL analyzer, security, i18n)
bun run lint    # TypeScript type check (tsc --noEmit)
bun run build   # Vite production bundle + esbuild server bundle
```

---

## Environment Variables

See `.env.example` for the full documented template:

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `GEMINI_API_KEY` | Yes (for `/api/analyze`) | — | Server-side Gemini API key. Never exposed to the browser. |
| `GEMINI_MODEL` | No | `gemini-3.1-flash-lite` | Gemini model identifier used by the Interactions API (e.g. `gemini-helium` as fallback override). |
| `PORT` | No | `3000` | Port bound by the Express server (`0.0.0.0`). |
| `NODE_ENV` | No | — | Set to `production` to serve `dist/` static files and default `trust proxy` to `1`. |
| `TRUST_PROXY` | No | `1` in prod / `false` in dev | Safe Express `trust proxy` setting (`false`, hop count like `1`, or explicit proxy/CIDR list). |
| `ANALYZE_RATE_LIMIT_PER_MIN` | No | `20` | Per-IP sliding-window limit for `POST /api/analyze`. |
| `GLOBAL_ANALYZE_LIMIT_PER_MIN` | No | `120` | Per-instance global sliding-window ceiling for `POST /api/analyze`. |
| `URL_RATE_LIMIT_PER_MIN` | No | `45` | Per-IP sliding-window limit for `POST /api/analyze-url`. |
| `MAX_CONCURRENT_ANALYSES` | No | `6` | Maximum simultaneous in-flight Gemini requests per instance. |

---

## API Endpoints

- `GET /api/health` — Returns service readiness, whether `GEMINI_API_KEY` is configured (boolean only, never the key), configured model name, and current in-flight analysis count.
- `POST /api/analyze` — Validates `{ text, category, language }` with Zod, applies per-IP/global rate limits and the concurrency gate, invokes Gemini server-side, grounds quotes verbatim, computes the deterministic heuristic score, statically inspects up to 5 embedded URLs, and returns structured JSON.
- `POST /api/analyze-url` — Validates `{ url, language }` with Zod and returns purely static URL anatomy, PSL domain decomposition, encoding/homograph/lookalike findings, and SSRF target classification without making outbound network requests.

---

## Risk Methodology

- The score (0–100) is a **deterministic heuristic** calculated from **model-extracted, quote-grounded indicators**—it is **not** a statistically calibrated probability of fraud.
- Matching an excerpt verbatim proves the text appeared in the submission; it does **not** independently verify factual truth or prove an AI interpretation is correct.
- Repeated indicators in the same family and overlapping excerpts across families are discounted (35%) and capped per family to prevent double-counting.
- Missing context adds **0 points**. Brief messages with zero indicators and zero neutral/legitimate cues return `insufficient_evidence`.
- Standard published institutional application fees on official portals are distinguished from deceptive upfront release fees, personal payment channels, secrecy, or urgency.

---

## Privacy, Security & Limitations

- **External Processing Disclosure**: Submitted message text is sent to the **Google Gemini API** for analysis. RedFlag AI does not have a database of its own and does not log submitted text in application logs, **but it does not control Google Gemini's external retention or logging policies**. Do not paste real passwords, full payment card numbers, or private ID photos.
- **Single-Instance Rate Limiting**: The built-in rate limiter and concurrency gate operate in memory per instance. For multi-instance production deployments, pair them with upstream edge rate limiting (e.g., CDN/API gateway) or a shared store such as Redis.
- **Static URL Analysis Only**: URL Intelligence performs **no** live DNS resolution, WHOIS lookups, TLS certificate verification, redirects, or threat-feed reputation checks. A clean static score does not guarantee a site is safe.
- **Iframe Compatibility**: `X-Frame-Options: DENY` is intentionally omitted so embedded previews work cleanly. Other hardening headers (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) remain enabled.

---

## Screenshots

> Add real captured screenshots to `docs/screenshots/` before publishing.

- Landing Page — `docs/screenshots/landing-page.png` *(placeholder)*
- Analysis Workspace & Results Dashboard — `docs/screenshots/analysis-results.png` *(placeholder)*
- URL Intelligence — `docs/screenshots/url-intelligence.png` *(placeholder)*
- Urdu (RTL) & Bengali Localization — `docs/screenshots/multilingual-rtl.png` *(placeholder)*
