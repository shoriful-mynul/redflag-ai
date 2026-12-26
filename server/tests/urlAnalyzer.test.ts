import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  analyzeUrlStatically,
  assertSafeOutboundUrl,
  extractUrlsFromText,
} from '../urlAnalyzer.ts';

describe('urlAnalyzer static checks', () => {
  it('scores official HTTPS URL low risk with liveReputationChecked=false', () => {
    const res = analyzeUrlStatically('https://github.com/login', 'en');
    assert.equal(res.validSyntax, true);
    assert.equal(res.staticOnly, true);
    assert.equal(res.liveReputationChecked, false);
    assert.equal(res.ssrfTargetClass, 'none');
    assert.equal(res.riskLevel, 'low');
    assert.equal(res.riskScore, 0);
  });

  it('flags leetspeak brand lookalike and subdomain spoofing', () => {
    const leet = analyzeUrlStatically('https://micros0ft-login-verify.top/account', 'en');
    assert.equal(leet.validSyntax, true);
    assert.ok(leet.riskScore >= 50);
    assert.ok(leet.indicators.some((i) => i.title.toLowerCase().includes('leetspeak')));

    const subSpoof = analyzeUrlStatically('https://google.com.security-check.xyz/signin', 'en');
    assert.equal(subSpoof.validSyntax, true);
    assert.ok(subSpoof.riskScore >= 50);
    assert.ok(subSpoof.indicators.some((i) => i.title.toLowerCase().includes('subdomain')));
  });

  it('flags authority @ userinfo trick without false-positiving email in query string', () => {
    const tricky = analyzeUrlStatically(
      'https://fulbright.org@evil-collect.work/claim-scholarship',
      'en'
    );
    assert.ok(tricky.indicators.some((i) => i.category === 'authority'));
    assert.ok(tricky.riskScore >= 50);

    const benignQuery = analyzeUrlStatically(
      'https://example.org/reset?email=student@example.org',
      'en'
    );
    assert.equal(
      benignQuery.indicators.some((i) => i.category === 'authority'),
      false
    );
  });

  it('avoids false positives for short brand tokens embedded in normal words', () => {
    const res = analyzeUrlStatically('https://check-status.example.org/metadata', 'en');
    assert.equal(
      res.indicators.some((i) => i.category === 'impersonation'),
      false
    );
  });

  it('detects SSRF-sensitive hosts including metadata, RFC1918, loopback, and alt IPs', () => {
    const meta = analyzeUrlStatically('http://169.254.169.254/latest/meta-data/', 'en');
    assert.equal(meta.ssrfTargetClass, 'link_local_metadata');
    assert.ok(meta.ssrfBlockedReason);
    assert.equal(assertSafeOutboundUrl('http://169.254.169.254/latest/meta-data/').safe, false);

    assert.equal(analyzeUrlStatically('http://localhost:8080/admin', 'en').ssrfTargetClass, 'localhost');
    assert.equal(analyzeUrlStatically('http://127.0.0.1/status', 'en').ssrfTargetClass, 'loopback');
    assert.equal(analyzeUrlStatically('http://192.168.1.1/', 'en').ssrfTargetClass, 'private_rfc1918');
    assert.equal(analyzeUrlStatically('http://10.0.0.5/', 'en').ssrfTargetClass, 'private_rfc1918');
    assert.equal(analyzeUrlStatically('http://2130706433/', 'en').ssrfTargetClass, 'loopback');
    assert.equal(analyzeUrlStatically('http://0x7f000001/', 'en').ssrfTargetClass, 'loopback');
    assert.equal(analyzeUrlStatically('http://0177.0.0.1/', 'en').ssrfTargetClass, 'loopback');
    assert.equal(analyzeUrlStatically('http://[::1]/', 'en').ssrfTargetClass, 'loopback');
    assert.equal(assertSafeOutboundUrl('https://example.org/info').safe, true);
  });

  it('blocks disallowed schemes and handles malformed URLs safely', () => {
    const js = analyzeUrlStatically('javascript:alert(1)', 'en');
    assert.equal(js.validSyntax, false);
    assert.equal(js.errorCode, 'DISALLOWED_SCHEME');
    assert.equal(js.riskLevel, 'critical');

    const dataUri = analyzeUrlStatically('data:text/html,<script>alert(1)</script>', 'en');
    assert.equal(dataUri.validSyntax, false);
    assert.equal(dataUri.errorCode, 'DISALLOWED_SCHEME');

    const fileUri = analyzeUrlStatically('file:///etc/passwd', 'en');
    assert.equal(fileUri.validSyntax, false);
    assert.equal(fileUri.errorCode, 'DISALLOWED_SCHEME');

    const bad = analyzeUrlStatically('not a valid url', 'en');
    assert.equal(bad.validSyntax, false);
    assert.equal(bad.errorCode, 'MALFORMED_URL');
  });

  it('flags double encoding, double extensions, open redirects, and shorteners', () => {
    const enc = analyzeUrlStatically('https://example.org/go?target=foo%252Fbar', 'en');
    assert.ok(enc.indicators.some((i) => i.category === 'encoding'));

    const dblExt = analyzeUrlStatically('https://example.org/offer_letter.pdf.exe', 'en');
    assert.ok(dblExt.indicators.some((i) => i.title.toLowerCase().includes('double file')));

    const redir = analyzeUrlStatically('https://example.org/out?redirect=https://evil.test/', 'en');
    assert.ok(redir.indicators.some((i) => i.title.toLowerCase().includes('open-redirect')));

    const short = analyzeUrlStatically('https://bit.ly/3xDemoLink', 'en');
    assert.ok(short.indicators.some((i) => i.title.toLowerCase().includes('shortener')));
  });

  it('parses regional multi-part public suffixes accurately via tldts', () => {
    const au = analyzeUrlStatically('https://portal.university.com.au/apply', 'en');
    assert.equal(au.components.registeredDomain, 'university.com.au');
    assert.equal(au.components.subdomain, 'portal');
    assert.equal(au.components.tld, 'com.au');

    const nz = analyzeUrlStatically('https://jobs.example.co.nz/careers', 'en');
    assert.equal(nz.components.registeredDomain, 'example.co.nz');
    assert.equal(nz.components.subdomain, 'jobs');
    assert.equal(nz.components.tld, 'co.nz');

    const za = analyzeUrlStatically('https://a.b.company.co.za/info', 'en');
    assert.equal(za.components.registeredDomain, 'company.co.za');
    assert.equal(za.components.subdomain, 'a.b');
    assert.equal(za.components.tld, 'co.za');
    assert.equal(za.metrics.subdomainDepth, 2);

    const bd = analyzeUrlStatically('https://verify.bank.com.bd/status', 'en');
    assert.equal(bd.components.registeredDomain, 'bank.com.bd');
    assert.equal(bd.components.subdomain, 'verify');
    assert.equal(bd.components.tld, 'com.bd');

    const pk = analyzeUrlStatically('https://admissions.campus.edu.pk/scholarships', 'en');
    assert.equal(pk.components.registeredDomain, 'campus.edu.pk');
    assert.equal(pk.components.subdomain, 'admissions');
    assert.equal(pk.components.tld, 'edu.pk');

    const spoof = analyzeUrlStatically('https://google.com.au.evil-collect.co.za/signin', 'en');
    assert.equal(spoof.components.registeredDomain, 'evil-collect.co.za');
    assert.ok(spoof.indicators.some((i) => i.category === 'impersonation'));
  });

  it('extracts unique HTTP/HTTPS URLs with trailing punctuation trimmed', () => {
    const text =
      'Check https://example.org/apply, also https://example.org/apply. Backup: http://bit.ly/abc!';
    assert.deepEqual(extractUrlsFromText(text, 5), [
      'https://example.org/apply',
      'http://bit.ly/abc',
    ]);
  });
});
