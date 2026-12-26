export type TrustProxyValue = boolean | number | string | string[];

/**
 * Safely resolves Express `trust proxy` configuration from the environment.
 * Never defaults blindly to `true` (which allows any client to spoof X-Forwarded-For).
 *
 * Supported values for TRUST_PROXY:
 * - "false" | "0" -> false (direct connections, ignore forwarded headers)
 * - "true"        -> true (only when behind a fully locked-down ingress proxy)
 * - positive int  -> hop count (e.g. "1" on single-hop Cloud Run / Render / Nginx)
 * - CSV string    -> Express proxy preset/IP/CIDR list (e.g. "loopback,linklocal,uniquelocal")
 *
 * When unset: defaults to `1` in production (single reverse proxy hop) and `false` otherwise.
 */
export function resolveTrustProxy(
  rawValue: string | undefined,
  nodeEnv: string | undefined
): TrustProxyValue {
  const trimmed = rawValue?.trim();
  if (!trimmed) {
    return nodeEnv === 'production' ? 1 : false;
  }
  const lower = trimmed.toLowerCase();
  if (lower === 'false' || lower === '0' || lower === 'off' || lower === 'no') {
    return false;
  }
  if (lower === 'true' || lower === 'on' || lower === 'yes') {
    return true;
  }
  if (/^\d+$/.test(trimmed)) {
    const hops = Number.parseInt(trimmed, 10);
    return hops > 0 ? hops : false;
  }
  const parts = trimmed
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length === 1) return parts[0];
  return parts;
}

export function parsePositiveIntEnv(
  rawValue: string | undefined,
  fallback: number,
  min = 1,
  max = 100_000
): number {
  const trimmed = rawValue?.trim();
  if (!trimmed || !/^\d+$/.test(trimmed)) return fallback;
  const parsed = Number.parseInt(trimmed, 10);
  if (!Number.isFinite(parsed) || parsed < min) return fallback;
  return Math.min(parsed, max);
}

export interface RateLimitDecision {
  allowed: boolean;
  reason?: 'ip_limit' | 'global_limit';
  remainingIp: number;
  retryAfterSeconds: number;
}

export interface SlidingWindowLimiterOptions {
  maxPerKey: number;
  maxGlobal?: number;
  windowMs: number;
  maxTrackedKeys?: number;
  nowFn?: () => number;
}

/**
 * Bounded in-memory sliding-window rate limiter with optional global ceiling.
 * Protects single-instance deployments against abusive IP floods and runaway API costs.
 * Note: for multi-instance production deployments, replace or supplement with a shared
 * store (such as Redis) or upstream edge rate limiting.
 */
export class SlidingWindowRateLimiter {
  private readonly buckets = new Map<string, number[]>();
  private globalHits: number[] = [];
  private readonly maxPerKey: number;
  private readonly maxGlobal: number | undefined;
  private readonly windowMs: number;
  private readonly maxTrackedKeys: number;
  private readonly nowFn: () => number;

  constructor(options: SlidingWindowLimiterOptions) {
    this.maxPerKey = options.maxPerKey;
    this.maxGlobal = options.maxGlobal;
    this.windowMs = options.windowMs;
    this.maxTrackedKeys = options.maxTrackedKeys ?? 10_000;
    this.nowFn = options.nowFn ?? (() => Date.now());
  }

  check(key: string): RateLimitDecision {
    const now = this.nowFn();
    const cutoff = now - this.windowMs;

    // Prune global window if enabled
    if (this.maxGlobal !== undefined) {
      this.globalHits = this.globalHits.filter((t) => t > cutoff);
      if (this.globalHits.length >= this.maxGlobal) {
        const oldest = this.globalHits[0] ?? now;
        const retryAfterSeconds = Math.max(1, Math.ceil((oldest + this.windowMs - now) / 1000));
        return {
          allowed: false,
          reason: 'global_limit',
          remainingIp: 0,
          retryAfterSeconds,
        };
      }
    }

    // Prune current IP bucket
    const existing = this.buckets.get(key) ?? [];
    const recent = existing.filter((t) => t > cutoff);

    if (recent.length >= this.maxPerKey) {
      const oldest = recent[0] ?? now;
      const retryAfterSeconds = Math.max(1, Math.ceil((oldest + this.windowMs - now) / 1000));
      // Keep bucket fresh in map insertion order
      this.buckets.delete(key);
      this.buckets.set(key, recent);
      return {
        allowed: false,
        reason: 'ip_limit',
        remainingIp: 0,
        retryAfterSeconds,
      };
    }

    // Enforce bounded memory by evicting oldest tracked key when full
    if (!this.buckets.has(key) && this.buckets.size >= this.maxTrackedKeys) {
      const oldestKey = this.buckets.keys().next().value;
      if (oldestKey !== undefined) {
        this.buckets.delete(oldestKey);
      }
    }

    recent.push(now);
    this.buckets.delete(key);
    this.buckets.set(key, recent);

    if (this.maxGlobal !== undefined) {
      this.globalHits.push(now);
    }

    return {
      allowed: true,
      remainingIp: Math.max(0, this.maxPerKey - recent.length),
      retryAfterSeconds: 0,
    };
  }

  prune(): void {
    const cutoff = this.nowFn() - this.windowMs;
    if (this.maxGlobal !== undefined) {
      this.globalHits = this.globalHits.filter((t) => t > cutoff);
    }
    for (const [k, hits] of this.buckets.entries()) {
      const fresh = hits.filter((t) => t > cutoff);
      if (fresh.length === 0) this.buckets.delete(k);
      else this.buckets.set(k, fresh);
    }
  }

  get trackedKeyCount(): number {
    return this.buckets.size;
  }
}

/**
 * Lightweight concurrency gate to cap simultaneous in-flight Gemini requests.
 */
export class ConcurrencyGate {
  private active = 0;
  private readonly maxConcurrent: number;

  constructor(maxConcurrent: number) {
    this.maxConcurrent = Math.max(1, maxConcurrent);
  }

  tryAcquire(): (() => void) | null {
    if (this.active >= this.maxConcurrent) {
      return null;
    }
    this.active += 1;
    let released = false;
    return () => {
      if (released) return;
      released = true;
      this.active = Math.max(0, this.active - 1);
    };
  }

  get inFlight(): number {
    return this.active;
  }

  get limit(): number {
    return this.maxConcurrent;
  }
}
