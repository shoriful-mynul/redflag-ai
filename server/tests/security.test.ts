import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  ConcurrencyGate,
  parsePositiveIntEnv,
  resolveTrustProxy,
  SlidingWindowRateLimiter,
} from '../security.ts';

describe('server security helpers', () => {
  it('resolves trust proxy safely without blindly trusting all headers', () => {
    assert.equal(resolveTrustProxy(undefined, 'development'), false);
    assert.equal(resolveTrustProxy(undefined, 'production'), 1);
    assert.equal(resolveTrustProxy('false', 'production'), false);
    assert.equal(resolveTrustProxy('0', 'production'), false);
    assert.equal(resolveTrustProxy('2', 'production'), 2);
    assert.equal(resolveTrustProxy('true', 'production'), true);
    assert.equal(resolveTrustProxy('loopback', 'production'), 'loopback');
    assert.deepEqual(resolveTrustProxy('loopback, linklocal, uniquelocal', 'production'), [
      'loopback',
      'linklocal',
      'uniquelocal',
    ]);
  });

  it('parses positive integer env overrides safely with fallbacks and caps', () => {
    assert.equal(parsePositiveIntEnv(undefined, 20), 20);
    assert.equal(parsePositiveIntEnv('abc', 20), 20);
    assert.equal(parsePositiveIntEnv('-5', 20), 20);
    assert.equal(parsePositiveIntEnv('0', 20, 1), 20);
    assert.equal(parsePositiveIntEnv('15', 20), 15);
    assert.equal(parsePositiveIntEnv('999999', 20, 1, 500), 500);
  });

  it('enforces per-IP sliding window limit and window expiry', () => {
    let now = 1_000_000;
    const limiter = new SlidingWindowRateLimiter({
      maxPerKey: 2,
      windowMs: 60_000,
      nowFn: () => now,
    });

    assert.equal(limiter.check('1.1.1.1').allowed, true);
    assert.equal(limiter.check('1.1.1.1').allowed, true);

    const blocked = limiter.check('1.1.1.1');
    assert.equal(blocked.allowed, false);
    assert.equal(blocked.reason, 'ip_limit');
    assert.ok(blocked.retryAfterSeconds >= 1);

    // Different IP still allowed
    assert.equal(limiter.check('2.2.2.2').allowed, true);

    // After window passes, first IP allowed again
    now += 61_000;
    assert.equal(limiter.check('1.1.1.1').allowed, true);
    limiter.prune();
    assert.equal(limiter.trackedKeyCount, 1);
  });

  it('enforces global ceiling and bounded tracked-key eviction', () => {
    let now = 2_000_000;
    const limiter = new SlidingWindowRateLimiter({
      maxPerKey: 10,
      maxGlobal: 3,
      windowMs: 60_000,
      maxTrackedKeys: 2,
      nowFn: () => now,
    });

    assert.equal(limiter.check('ip-a').allowed, true);
    assert.equal(limiter.check('ip-b').allowed, true);
    assert.equal(limiter.check('ip-c').allowed, true);
    assert.equal(limiter.trackedKeyCount, 2);

    const globalBlocked = limiter.check('ip-d');
    assert.equal(globalBlocked.allowed, false);
    assert.equal(globalBlocked.reason, 'global_limit');

    now += 61_000;
    assert.equal(limiter.check('ip-d').allowed, true);
  });

  it('gates concurrent analyses and handles idempotent release safely', () => {
    const gate = new ConcurrencyGate(2);
    const releaseA = gate.tryAcquire();
    const releaseB = gate.tryAcquire();
    assert.ok(releaseA);
    assert.ok(releaseB);
    assert.equal(gate.inFlight, 2);
    assert.equal(gate.tryAcquire(), null);

    // Calling release twice should only decrement once
    releaseA();
    releaseA();
    assert.equal(gate.inFlight, 1);
    const releaseC = gate.tryAcquire();
    assert.ok(releaseC);
    assert.equal(gate.inFlight, 2);

    releaseB();
    releaseC();
    assert.equal(gate.inFlight, 0);
  });
});
