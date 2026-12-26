import type {
  Language,
  RiskLevel,
  Severity,
  SsrfTargetClass,
  UrlAnalysisResult,
  UrlCheckStatus,
  UrlComponents,
  UrlIndicator,
  UrlIndicatorCategory,
  UrlMetrics,
  UrlObservation,
  UrlSyntaxCheck,
} from '../shared/types.ts';
import {
  URL_HEURISTIC_DISCLAIMERS,
  URL_REPUTATION_NOTICES,
  URL_RISK_LEVEL_REASONS,
} from './i18n.ts';

export const URL_METHODOLOGY_VERSION = 'url-v1.1';

const DISALLOWED_SCHEME_RE = /^(javascript|data|vbscript|file|ftp|ftps|blob|chrome|about|mailto|tel|jar|gopher|dict|ldap):/i;

const KNOWN_SHORTENERS = new Set([
  'bit.ly',
  'tinyurl.com',
  't.co',
  'goo.gl',
  'ow.ly',
  'is.gd',
  'buff.ly',
  'cutt.ly',
  'rb.gy',
  'shorturl.at',
  'tiny.cc',
  'rebrand.ly',
]);

const ABUSED_TLDS = new Set([
  'zip',
  'mov',
  'top',
  'xyz',
  'click',
  'link',
  'gq',
  'tk',
  'ml',
  'cf',
  'ga',
  'work',
  'rest',
  'loan',
  'buzz',
  'shop',
  'icu',
  'fit',
  'vip',
]);

const MULTI_PART_SUFFIXES = new Set([
  'co.uk',
  'ac.uk',
  'gov.uk',
  'org.uk',
  'com.bd',
  'edu.bd',
  'gov.bd',
  'ac.bd',
  'org.bd',
  'com.pk',
  'edu.pk',
  'gov.pk',
  'org.pk',
  'co.in',
  'gov.in',
  'ac.in',
  'edu.au',
  'gov.au',
  'com.au',
  'co.jp',
  'ne.jp',
]);

interface WatchedBrand {
  token: string;
  label: string;
  officialDomains: string[];
  shortBoundaryOnly?: boolean;
}

const WATCHED_BRANDS: WatchedBrand[] = [
  { token: 'google', label: 'Google', officialDomains: ['google.com', 'accounts.google.com', 'googleapis.com', 'google.co.uk'] },
  { token: 'microsoft', label: 'Microsoft', officialDomains: ['microsoft.com', 'live.com', 'outlook.com', 'office.com', 'microsoftonline.com'] },
  { token: 'apple', label: 'Apple', officialDomains: ['apple.com', 'icloud.com'] },
  { token: 'amazon', label: 'Amazon', officialDomains: ['amazon.com', 'amazon.co.uk', 'amazon.in', 'aws.amazon.com'] },
  { token: 'paypal', label: 'PayPal', officialDomains: ['paypal.com', 'paypal.me'] },
  { token: 'github', label: 'GitHub', officialDomains: ['github.com', 'githubusercontent.com'] },
  { token: 'linkedin', label: 'LinkedIn', officialDomains: ['linkedin.com'] },
  { token: 'meta', label: 'Meta', officialDomains: ['meta.com', 'facebook.com', 'instagram.com', 'whatsapp.com'], shortBoundaryOnly: true },
  { token: 'facebook', label: 'Facebook', officialDomains: ['facebook.com', 'fb.com'] },
  { token: 'whatsapp', label: 'WhatsApp', officialDomains: ['whatsapp.com', 'wa.me'] },
  { token: 'telegram', label: 'Telegram', officialDomains: ['telegram.org', 't.me'] },
  { token: 'fulbright', label: 'Fulbright', officialDomains: ['fulbrightonline.org', 'us.fulbrightonline.org', 'fulbrightprogram.org', 'state.gov'] },
  { token: 'chevening', label: 'Chevening', officialDomains: ['chevening.org', 'gov.uk'] },
  { token: 'erasmus', label: 'Erasmus', officialDomains: ['europa.eu', 'erasmus-plus.ec.europa.eu'] },
  { token: 'stripe', label: 'Stripe', officialDomains: ['stripe.com'] },
  { token: 'bkash', label: 'bKash', officialDomains: ['bkash.com'] },
  { token: 'nagad', label: 'Nagad', officialDomains: ['nagad.com.bd'] },
  { token: 'jazzcash', label: 'JazzCash', officialDomains: ['jazzcash.com.pk'] },
  { token: 'easypaisa', label: 'EasyPaisa', officialDomains: ['easypaisa.com.pk'] },
  { token: 'hec', label: 'HEC', officialDomains: ['hec.gov.pk'], shortBoundaryOnly: true },
  { token: 'dhl', label: 'DHL', officialDomains: ['dhl.com'], shortBoundaryOnly: true },
];

const SUSPICIOUS_PATH_KEYWORDS = [
  'login',
  'signin',
  'sign-in',
  'verify',
  'verification',
  'confirm-account',
  'account-suspended',
  'suspend',
  'unlock',
  'reset-password',
  'update-billing',
  'otp',
  'claim-prize',
  'claim-scholarship',
  'release-fee',
  'pay-fee',
  'kyc-update',
  'webscr',
  'secure-portal',
];

const REDIRECT_PARAM_NAMES = new Set([
  'redirect',
  'redirect_uri',
  'redirect_url',
  'next',
  'url',
  'return',
  'return_url',
  'goto',
  'target',
  'dest',
  'destination',
  'continue',
]);

const SENSITIVE_QUERY_NAMES = new Set([
  'password',
  'passwd',
  'pwd',
  'pin',
  'otp',
  'cvv',
  'ssn',
  'token',
  'session',
  'sessionid',
  'auth',
  'secret',
  'cardnumber',
  'passport',
  'nid',
  'cnic',
]);

const DOUBLE_EXT_RE = /\.(pdf|doc|docx|xls|xlsx|jpg|jpeg|png|txt|zip)\.(exe|scr|bat|cmd|msi|vbs|js|ps1|apk|hta|iso)$/i;
const RISKY_SINGLE_EXT_RE = /\.(exe|scr|bat|cmd|msi|vbs|ps1|hta)$/i;

const SEVERITY_MULTIPLIERS: Record<Severity, number> = {
  low: 0.6,
  medium: 1.0,
  high: 1.25,
  critical: 1.4,
};

const CATEGORY_CAPS: Record<UrlIndicatorCategory, number> = {
  transport: 12,
  authority: 40,
  ip_host: 45,
  structure: 24,
  encoding: 28,
  impersonation: 44,
  path_query: 32,
  reputation_limit: 0,
};

const SECONDARY_CATEGORY_FACTOR = 0.35;

function foldLeetspeak(input: string): string {
  return input
    .toLowerCase()
    .replaceAll('0', 'o')
    .replaceAll('1', 'l')
    .replaceAll('3', 'e')
    .replaceAll('4', 'a')
    .replaceAll('5', 's')
    .replaceAll('7', 't')
    .replaceAll('8', 'b')
    .replaceAll('rn', 'm')
    .replaceAll('vv', 'w');
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[] = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i += 1) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j += 1) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[n];
}

function parseStandardIpv4(host: string): number[] | null {
  const parts = host.split('.');
  if (parts.length !== 4) return null;
  const octets: number[] = [];
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    if (part.length > 1 && part.startsWith('0')) return null; // handled as octal
    const num = Number(part);
    if (num < 0 || num > 255) return null;
    octets.push(num);
  }
  return octets;
}

function parseAlternativeIpv4(host: string): { octets: number[]; notation: string } | null {
  // Single integer decimal (e.g. 2130706433)
  if (/^\d{8,10}$/.test(host)) {
    const val = Number(host);
    if (val >= 0 && val <= 0xffffffff) {
      return {
        octets: [(val >>> 24) & 255, (val >>> 16) & 255, (val >>> 8) & 255, val & 255],
        notation: 'decimal integer IPv4',
      };
    }
  }
  // Hex integer (e.g. 0x7f000001)
  if (/^0x[0-9a-f]{1,8}$/i.test(host)) {
    const val = Number.parseInt(host, 16);
    if (val >= 0 && val <= 0xffffffff) {
      return {
        octets: [(val >>> 24) & 255, (val >>> 16) & 255, (val >>> 8) & 255, val & 255],
        notation: 'hexadecimal IPv4',
      };
    }
  }
  // Dotted octal or hex (e.g. 0177.0.0.1 or 0x7f.0.0.1)
  const parts = host.split('.');
  if (parts.length === 4 && parts.every((p) => /^(0x[0-9a-f]+|0[0-7]*|\d+)$/i.test(p))) {
    const hasAlt = parts.some((p) => /^0x/i.test(p) || (p.length > 1 && p.startsWith('0')));
    if (hasAlt) {
      const octets: number[] = [];
      for (const p of parts) {
        const val = /^0x/i.test(p)
          ? Number.parseInt(p, 16)
          : p.length > 1 && p.startsWith('0')
            ? Number.parseInt(p, 8)
            : Number.parseInt(p, 10);
        if (Number.isNaN(val) || val < 0 || val > 255) return null;
        octets.push(val);
      }
      return { octets, notation: 'octal/hex dotted IPv4' };
    }
  }
  return null;
}

function classifyIpv4(octets: number[]): SsrfTargetClass {
  const [a, b] = octets;
  if (a === 127) return 'loopback';
  if (a === 0) return 'reserved_or_multicast';
  if (a === 10) return 'private_rfc1918';
  if (a === 172 && b >= 16 && b <= 31) return 'private_rfc1918';
  if (a === 192 && b === 168) return 'private_rfc1918';
  if (a === 169 && b === 254) return 'link_local_metadata';
  if (a === 100 && b >= 64 && b <= 127) return 'cgnat_shared';
  if (a >= 224) return 'reserved_or_multicast';
  return 'none';
}

function classifyIpv6(hostRaw: string): { isIpv6: boolean; ssrfClass: SsrfTargetClass } {
  const clean = hostRaw.replace(/^\[|\]$/g, '').toLowerCase();
  if (!clean.includes(':')) return { isIpv6: false, ssrfClass: 'none' };

  if (clean === '::1' || clean === '0:0:0:0:0:0:0:1' || clean === '::') {
    return { isIpv6: true, ssrfClass: 'loopback' };
  }
  // IPv4-mapped IPv6 (dotted or hex form)
  const mappedDotted = /^::ffff:(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})$/.exec(clean);
  if (mappedDotted) {
    const octets = parseStandardIpv4(mappedDotted[1]);
    if (octets) return { isIpv6: true, ssrfClass: classifyIpv4(octets) };
  }
  const mappedHex = /^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(clean);
  if (mappedHex) {
    const hi = Number.parseInt(mappedHex[1], 16);
    const lo = Number.parseInt(mappedHex[2], 16);
    return {
      isIpv6: true,
      ssrfClass: classifyIpv4([(hi >> 8) & 255, hi & 255, (lo >> 8) & 255, lo & 255]),
    };
  }
  // Unique local fc00::/7 or link-local fe80::/10
  if (/^(fc|fd)[0-9a-f]{2}:/.test(clean) || /^fe[89ab][0-9a-f]:/.test(clean)) {
    return { isIpv6: true, ssrfClass: 'ipv6_private_or_local' };
  }
  return { isIpv6: true, ssrfClass: 'none' };
}

function classifyHostnameTarget(hostname: string): {
  isIpLiteral: boolean;
  isAltIp: boolean;
  altIpNotation?: string;
  ssrfClass: SsrfTargetClass;
} {
  const host = hostname.replace(/\.+$/, '').toLowerCase();
  if (host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local')) {
    return { isIpLiteral: false, isAltIp: false, ssrfClass: 'localhost' };
  }
  if (host === 'metadata.google.internal') {
    return { isIpLiteral: false, isAltIp: false, ssrfClass: 'link_local_metadata' };
  }
  const std4 = parseStandardIpv4(host);
  if (std4) {
    return { isIpLiteral: true, isAltIp: false, ssrfClass: classifyIpv4(std4) };
  }
  const alt4 = parseAlternativeIpv4(host);
  if (alt4) {
    return {
      isIpLiteral: true,
      isAltIp: true,
      altIpNotation: alt4.notation,
      ssrfClass: classifyIpv4(alt4.octets),
    };
  }
  const v6 = classifyIpv6(host);
  if (v6.isIpv6) {
    return { isIpLiteral: true, isAltIp: false, ssrfClass: v6.ssrfClass };
  }
  return { isIpLiteral: false, isAltIp: false, ssrfClass: 'none' };
}

export function assertSafeOutboundUrl(rawUrl: string): {
  safe: boolean;
  reason?: string;
  targetClass: SsrfTargetClass;
} {
  if (/[\r\n\t\0]/.test(rawUrl)) {
    return { safe: false, reason: 'URL contains control characters.', targetClass: 'none' };
  }
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return { safe: false, reason: 'URL could not be parsed.', targetClass: 'none' };
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return {
      safe: false,
      reason: `Unsupported scheme "${parsed.protocol}". Only http: and https: are allowed.`,
      targetClass: 'none',
    };
  }
  if (parsed.username || parsed.password) {
    return {
      safe: false,
      reason: 'Embedded credentials in URL authority are blocked.',
      targetClass: 'none',
    };
  }
  const classified = classifyHostnameTarget(parsed.hostname);
  if (classified.ssrfClass !== 'none') {
    return {
      safe: false,
      reason: `Blocked SSRF-sensitive target class: ${classified.ssrfClass}.`,
      targetClass: classified.ssrfClass,
    };
  }
  return { safe: true, targetClass: 'none' };
}

function splitDomain(hostname: string): {
  subdomain: string;
  registeredDomain: string;
  tld: string;
  subdomainDepth: number;
} {
  const clean = hostname.replace(/\.+$/, '').toLowerCase();
  const labels = clean.split('.').filter(Boolean);
  if (labels.length <= 1) {
    return { subdomain: '', registeredDomain: clean, tld: '', subdomainDepth: 0 };
  }
  const lastTwo = `${labels[labels.length - 2]}.${labels[labels.length - 1]}`;
  if (labels.length >= 3 && MULTI_PART_SUFFIXES.has(lastTwo)) {
    const reg = labels.slice(-3).join('.');
    const subs = labels.slice(0, -3);
    return {
      subdomain: subs.join('.'),
      registeredDomain: reg,
      tld: lastTwo,
      subdomainDepth: subs.length,
    };
  }
  const reg = labels.slice(-2).join('.');
  const subs = labels.slice(0, -2);
  return {
    subdomain: subs.join('.'),
    registeredDomain: reg,
    tld: labels[labels.length - 1],
    subdomainDepth: subs.length,
  };
}

function shannonEntropy(input: string): number {
  if (!input) return 0;
  const counts = new Map<string, number>();
  for (const ch of input) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  let h = 0;
  for (const c of counts.values()) {
    const p = c / input.length;
    h -= p * Math.log2(p);
  }
  return Math.round(h * 100) / 100;
}

function hasMixedScripts(text: string): boolean {
  let latin = false;
  let cyrillic = false;
  let greek = false;
  for (const ch of text) {
    if (/[a-zA-Z]/.test(ch)) latin = true;
    else if (/[\u0400-\u04FF]/.test(ch)) cyrillic = true;
    else if (/[\u0370-\u03FF]/.test(ch)) greek = true;
  }
  return [latin, cyrillic, greek].filter(Boolean).length >= 2;
}

function mapScoreToLevel(score: number): Exclude<RiskLevel, 'insufficient_evidence'> {
  if (score >= 75) return 'critical';
  if (score >= 50) return 'high';
  if (score >= 25) return 'medium';
  return 'low';
}

function emptyComponents(): UrlComponents {
  return {
    protocol: '',
    assumedProtocol: false,
    username: '',
    passwordPresent: false,
    hostname: '',
    port: '',
    subdomain: '',
    registeredDomain: '',
    tld: '',
    pathname: '',
    search: '',
    hash: '',
  };
}

function emptyMetrics(len: number): UrlMetrics {
  return {
    totalLength: len,
    hostnameLength: 0,
    subdomainDepth: 0,
    pathDepth: 0,
    queryParamCount: 0,
    hyphenCount: 0,
    digitCountInHost: 0,
    percentEncodedCount: 0,
    doubleEncodedCount: 0,
    hostnameEntropy: 0,
    hasTrailingDot: false,
    isIpLiteral: false,
    isAlternativeIpNotation: false,
    isPunycode: false,
    isMixedScript: false,
  };
}

interface RawUrlIndicator {
  title: string;
  category: UrlIndicatorCategory;
  severity: Severity;
  evidence: string;
  explanation: string;
  recommendedAction: string;
  baseWeight: number;
}

function scoreIndicators(raw: RawUrlIndicator[]): {
  indicators: UrlIndicator[];
  rawSum: number;
  cappedSum: number;
  score: number;
} {
  const sorted = raw
    .map((item) => ({
      item,
      mult: SEVERITY_MULTIPLIERS[item.severity],
      rawPoints: Math.round(item.baseWeight * SEVERITY_MULTIPLIERS[item.severity] * 10) / 10,
    }))
    .sort((a, b) => b.rawPoints - a.rawPoints);

  const catCounts: Partial<Record<UrlIndicatorCategory, number>> = {};
  const catTotals: Partial<Record<UrlIndicatorCategory, number>> = {};
  let rawSum = 0;
  let cappedSum = 0;

  const indicators: UrlIndicator[] = sorted.map(({ item, mult, rawPoints }, idx) => {
    const prevCount = catCounts[item.category] ?? 0;
    const prevTotal = catTotals[item.category] ?? 0;
    const cap = CATEGORY_CAPS[item.category];
    rawSum = Math.round((rawSum + rawPoints) * 10) / 10;

    const factor = prevCount > 0 ? SECONDARY_CATEGORY_FACTOR : 1;
    const notes: string[] = [
      prevCount > 0 ? `secondary in ${item.category} (35%)` : 'primary (100%)',
    ];
    let applied = Math.round(rawPoints * factor * 10) / 10;
    const remaining = Math.round(Math.max(0, cap - prevTotal) * 10) / 10;
    if (applied > remaining) {
      applied = remaining;
      notes.push(`capped at ${cap}`);
    }

    catCounts[item.category] = prevCount + 1;
    catTotals[item.category] = Math.round((prevTotal + applied) * 10) / 10;
    cappedSum = Math.round((cappedSum + applied) * 10) / 10;

    return {
      id: `URL-${String(idx + 1).padStart(2, '0')}`,
      title: item.title,
      category: item.category,
      severity: item.severity,
      evidence: item.evidence,
      explanation: item.explanation,
      recommendedAction: item.recommendedAction,
      baseWeight: item.baseWeight,
      severityMultiplier: mult,
      appliedPoints: applied,
      deduplicationNote: notes.join(' · '),
    };
  });

  return {
    indicators,
    rawSum,
    cappedSum,
    score: Math.min(100, Math.max(0, Math.round(cappedSum))),
  };
}

function buildErrorResult(params: {
  submittedUrl: string;
  language: Language;
  errorCode: string;
  errorMessage: string;
  severity?: Severity;
  score?: number;
  riskLevel?: RiskLevel;
}): UrlAnalysisResult {
  const score = params.score ?? 0;
  const riskLevel = params.riskLevel ?? 'insufficient_evidence';
  const indicators: UrlIndicator[] =
    params.errorCode === 'DISALLOWED_SCHEME'
      ? [
          {
            id: 'URL-01',
            title: 'Unsupported or Dangerous URL Scheme',
            category: 'transport',
            severity: params.severity ?? 'critical',
            evidence: params.submittedUrl.slice(0, 120),
            explanation: params.errorMessage,
            recommendedAction:
              'Never open non-HTTP/HTTPS links (such as javascript:, data:, or file:) from untrusted messages.',
            baseWeight: 55,
            severityMultiplier: 1.4,
            appliedPoints: score,
            deduplicationNote: 'restricted scheme override',
          },
        ]
      : [];

  return {
    submittedUrl: params.submittedUrl,
    validSyntax: false,
    errorCode: params.errorCode,
    errorMessage: params.errorMessage,
    methodologyVersion: URL_METHODOLOGY_VERSION,
    analyzedAt: new Date().toISOString(),
    staticOnly: true,
    liveReputationChecked: false,
    ssrfTargetClass: 'none',
    reputationNotice: URL_REPUTATION_NOTICES[params.language],
    heuristicDisclaimer: URL_HEURISTIC_DISCLAIMERS[params.language],
    riskScore: score,
    riskLevel,
    riskReason: URL_RISK_LEVEL_REASONS[params.language][riskLevel],
    components: emptyComponents(),
    metrics: emptyMetrics(params.submittedUrl.length),
    observations: [
      {
        label: 'Syntax Validation',
        value: params.errorCode,
        detail: params.errorMessage,
        status: params.errorCode === 'DISALLOWED_SCHEME' ? 'fail' : 'warn',
      },
    ],
    indicators,
    checks: [
      {
        id: 'scheme',
        label: 'Valid HTTP/HTTPS Scheme',
        status: 'fail',
        detail: params.errorMessage,
      },
    ],
    recommendedActions: [
      'Do not click or execute malformed or non-HTTP/HTTPS links from untrusted sources.',
      'Request the complete, official HTTPS URL directly from the organization’s verified website.',
    ],
    limitations: [URL_REPUTATION_NOTICES[params.language], URL_HEURISTIC_DISCLAIMERS[params.language]],
    rawSum: score,
    cappedSum: score,
  };
}

function isOfficialForBrand(registeredDomain: string, brand: WatchedBrand): boolean {
  return brand.officialDomains.some(
    (d) => registeredDomain === d || registeredDomain.endsWith(`.${d}`)
  );
}

function tokenMatchesBrand(label: string, brand: WatchedBrand): boolean {
  const lower = label.toLowerCase();
  if (lower === brand.token) return true;
  if (brand.shortBoundaryOnly) {
    // Prevent false positives like "hec" inside "check" or "meta" inside "metadata"
    const re = new RegExp(`(^|[^a-z0-9])${brand.token}([^a-z0-9]|$)`, 'i');
    return re.test(lower);
  }
  return lower.includes(brand.token);
}

export function analyzeUrlStatically(rawInput: string, language: Language = 'en'): UrlAnalysisResult {
  const submittedUrl = rawInput.trim();
  if (!submittedUrl) {
    return buildErrorResult({
      submittedUrl,
      language,
      errorCode: 'EMPTY_URL',
      errorMessage: 'Please enter a URL to inspect.',
    });
  }
  if (submittedUrl.length > 2048) {
    return buildErrorResult({
      submittedUrl: submittedUrl.slice(0, 200),
      language,
      errorCode: 'URL_TOO_LONG',
      errorMessage: 'URL exceeds the 2,048 character inspection limit.',
    });
  }
  if (/[\r\n\t\0]/.test(submittedUrl)) {
    return buildErrorResult({
      submittedUrl: submittedUrl.replace(/[\r\n\t\0]/g, ''),
      language,
      errorCode: 'CONTROL_CHARACTERS',
      errorMessage: 'URL contains forbidden control characters.',
      score: 60,
      riskLevel: 'high',
    });
  }
  if (DISALLOWED_SCHEME_RE.test(submittedUrl)) {
    return buildErrorResult({
      submittedUrl,
      language,
      errorCode: 'DISALLOWED_SCHEME',
      errorMessage:
        'Disallowed or dangerous URL scheme detected. Only HTTP and HTTPS URLs are permitted for inspection.',
      severity: 'critical',
      score: 85,
      riskLevel: 'critical',
    });
  }

  // Distinguish explicit unknown schemes (e.g. "custom://") from host:port (e.g. "example.com:8080")
  const explicitSchemeMatch = /^([a-z][a-z0-9+.-]*):\/\//i.exec(submittedUrl);
  let candidate = submittedUrl;
  let assumedProtocol = false;
  if (explicitSchemeMatch) {
    const scheme = explicitSchemeMatch[1].toLowerCase();
    if (scheme !== 'http' && scheme !== 'https') {
      return buildErrorResult({
        submittedUrl,
        language,
        errorCode: 'DISALLOWED_SCHEME',
        errorMessage: `Unsupported protocol "${scheme}://". Only http:// and https:// are accepted.`,
        severity: 'high',
        score: 75,
        riskLevel: 'critical',
      });
    }
  } else {
    candidate = `http://${submittedUrl}`;
    assumedProtocol = true;
  }

  if (/\s/.test(candidate)) {
    return buildErrorResult({
      submittedUrl,
      language,
      errorCode: 'MALFORMED_URL',
      errorMessage: 'URL contains internal whitespace and could not be parsed safely.',
    });
  }

  // Extract raw authority segment strictly before the first '/', '?', or '#'
  const afterScheme = candidate.slice(candidate.indexOf('://') + 3);
  const authorityEndIdx = afterScheme.search(/[/?#]/);
  const rawAuthority = authorityEndIdx === -1 ? afterScheme : afterScheme.slice(0, authorityEndIdx);
  const authorityHasAt = rawAuthority.includes('@');
  const authorityHasBackslash = rawAuthority.includes('\\');

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return buildErrorResult({
      submittedUrl,
      language,
      errorCode: 'MALFORMED_URL',
      errorMessage: 'The input could not be parsed as a valid HTTP/HTTPS URL.',
    });
  }

  const rawHost = parsed.hostname;
  if (!rawHost || rawHost.includes('..') || rawHost.startsWith('.')) {
    return buildErrorResult({
      submittedUrl,
      language,
      errorCode: 'INVALID_HOSTNAME',
      errorMessage: 'The hostname syntax is invalid or empty.',
    });
  }

  const hasTrailingDot = rawHost.endsWith('.');
  const cleanHost = rawHost.replace(/\.+$/, '').toLowerCase();
  const hostTarget = classifyHostnameTarget(cleanHost);
  const isLocalOrIp = hostTarget.isIpLiteral || hostTarget.ssrfClass === 'localhost';

  if (!isLocalOrIp && !cleanHost.includes('.')) {
    return buildErrorResult({
      submittedUrl,
      language,
      errorCode: 'INVALID_HOSTNAME',
      errorMessage: 'Hostname is missing a top-level domain (for example, .com or .edu).',
    });
  }

  const domainParts = isLocalOrIp
    ? { subdomain: '', registeredDomain: cleanHost, tld: '', subdomainDepth: 0 }
    : splitDomain(cleanHost);

  const percentMatches = submittedUrl.match(/%[0-9a-f]{2}/gi) ?? [];
  const doubleEncodedMatches = submittedUrl.match(/%25[0-9a-f]{2}/gi) ?? [];
  const pathSegments = parsed.pathname.split('/').filter(Boolean);
  const queryParams = Array.from(parsed.searchParams.entries());
  const hostWithoutDots = cleanHost.replace(/\./g, '');

  const components: UrlComponents = {
    protocol: parsed.protocol.replace(':', ''),
    assumedProtocol,
    username: parsed.username,
    passwordPresent: Boolean(parsed.password),
    hostname: cleanHost,
    port: parsed.port,
    subdomain: domainParts.subdomain,
    registeredDomain: domainParts.registeredDomain,
    tld: domainParts.tld,
    pathname: parsed.pathname || '/',
    search: parsed.search,
    hash: parsed.hash,
  };

  const metrics: UrlMetrics = {
    totalLength: submittedUrl.length,
    hostnameLength: cleanHost.length,
    subdomainDepth: domainParts.subdomainDepth,
    pathDepth: pathSegments.length,
    queryParamCount: queryParams.length,
    hyphenCount: (cleanHost.match(/-/g) ?? []).length,
    digitCountInHost: (cleanHost.match(/\d/g) ?? []).length,
    percentEncodedCount: percentMatches.length,
    doubleEncodedCount: doubleEncodedMatches.length,
    hostnameEntropy: shannonEntropy(hostWithoutDots),
    hasTrailingDot,
    isIpLiteral: hostTarget.isIpLiteral,
    isAlternativeIpNotation: hostTarget.isAltIp,
    isPunycode: cleanHost.includes('xn--'),
    isMixedScript: hasMixedScripts(cleanHost),
  };

  const rawIndicators: RawUrlIndicator[] = [];
  const observations: UrlObservation[] = [];
  const checks: UrlSyntaxCheck[] = [];

  // 1. Transport scheme observation
  if (parsed.protocol === 'https:') {
    observations.push({
      label: 'Transport Protocol',
      value: 'HTTPS',
      detail: 'Traffic uses encryption in transit. Note: phishing sites also commonly use HTTPS.',
      status: 'pass',
    });
    checks.push({
      id: 'https',
      label: 'HTTPS Encryption Scheme',
      status: 'pass',
      detail: 'Uses https:// (encryption only — does not prove domain trustworthiness).',
    });
  } else {
    rawIndicators.push({
      title: 'Unencrypted HTTP Scheme',
      category: 'transport',
      severity: 'low',
      evidence: assumedProtocol ? `(no scheme supplied; assumed http://) ${submittedUrl.slice(0, 60)}` : 'http://',
      explanation: assumedProtocol
        ? 'No protocol was provided; unencrypted HTTP was assumed for inspection.'
        : 'The link uses unencrypted HTTP, exposing submitted data to interception.',
      recommendedAction: 'Avoid entering passwords or personal details on plain HTTP sites.',
      baseWeight: 10,
    });
    observations.push({
      label: 'Transport Protocol',
      value: assumedProtocol ? 'HTTP (assumed)' : 'HTTP',
      detail: assumedProtocol
        ? 'Scheme was omitted from the submitted string.'
        : 'Plaintext transport without TLS encryption.',
      status: 'warn',
    });
    checks.push({
      id: 'https',
      label: 'HTTPS Encryption Scheme',
      status: 'warn',
      detail: assumedProtocol ? 'No scheme provided (assumed http://).' : 'Unencrypted http:// scheme.',
    });
  }

  // 2. Authority / userinfo (@) trick (strictly authority segment only)
  if (authorityHasAt || parsed.username || parsed.password) {
    rawIndicators.push({
      title: 'Embedded Credentials / "@" Authority Trick',
      category: 'authority',
      severity: 'critical',
      evidence: rawAuthority,
      explanation:
        'Everything before "@" in a URL authority is treated as username/password, while the real destination host follows "@". Attackers exploit this to disguise phishing domains.',
      recommendedAction: 'Do not open links containing "@" before the first slash.',
      baseWeight: 32,
    });
    checks.push({
      id: 'userinfo',
      label: 'No Authority "@" Obfuscation',
      status: 'fail',
      detail: 'Authority section contains embedded userinfo or "@" delimiter.',
    });
  } else {
    checks.push({
      id: 'userinfo',
      label: 'No Authority "@" Obfuscation',
      status: 'pass',
      detail: 'No embedded credentials detected in the authority segment.',
    });
  }

  if (authorityHasBackslash) {
    rawIndicators.push({
      title: 'Backslash Authority Confusion',
      category: 'authority',
      severity: 'high',
      evidence: rawAuthority,
      explanation: 'Backslashes inside the URL authority can cause parser confusion between browsers and filters.',
      recommendedAction: 'Verify the exact destination host before proceeding.',
      baseWeight: 22,
    });
  }

  // 3. IP literals & SSRF target classification
  let ssrfBlockedReason: string | undefined;
  if (hostTarget.ssrfClass !== 'none') {
    ssrfBlockedReason = `Target maps to internal/reserved class (${hostTarget.ssrfClass}) — blocked from server-side fetching.`;
    const isMeta = hostTarget.ssrfClass === 'link_local_metadata';
    rawIndicators.push({
      title: isMeta ? 'Cloud Metadata / Link-Local Address' : 'Private or Local Network Host',
      category: 'ip_host',
      severity: isMeta ? 'critical' : 'high',
      evidence: cleanHost,
      explanation: isMeta
        ? 'The host points to a link-local or cloud metadata range commonly targeted in SSRF attacks.'
        : `The host resolves to an internal/reserved target class (${hostTarget.ssrfClass}) rather than a public website.`,
      recommendedAction: 'Never follow internal or metadata addresses sent via external messages.',
      baseWeight: isMeta ? 34 : 26,
    });
  }

  if (hostTarget.isIpLiteral) {
    rawIndicators.push({
      title: hostTarget.isAltIp
        ? `Obfuscated IP Host (${hostTarget.altIpNotation})`
        : 'Direct IP-Address Host',
      category: 'ip_host',
      severity: hostTarget.isAltIp ? 'critical' : 'high',
      evidence: cleanHost,
      explanation: hostTarget.isAltIp
        ? `The hostname uses ${hostTarget.altIpNotation}, a technique frequently used to evade filters.`
        : 'Legitimate scholarships, banks, and employers rarely direct users to raw IP addresses instead of registered domains.',
      recommendedAction: 'Avoid visiting raw IP links from unsolicited messages.',
      baseWeight: hostTarget.isAltIp ? 30 : 22,
    });
    observations.push({
      label: 'Hostname Type',
      value: hostTarget.isAltIp ? `Alternative IP (${hostTarget.altIpNotation})` : 'Raw IP Literal',
      detail: 'No registered domain name is displayed.',
      status: 'fail',
    });
    checks.push({
      id: 'ip_host',
      label: 'Registered Domain Host',
      status: 'fail',
      detail: `Uses raw IP host (${cleanHost}).`,
    });
  } else {
    observations.push({
      label: 'Registered Domain',
      value: domainParts.registeredDomain,
      detail: domainParts.subdomain
        ? `Subdomain prefix: ${domainParts.subdomain}`
        : 'Apex / root domain with no subdomain prefix.',
      status: 'info',
    });
    checks.push({
      id: 'ip_host',
      label: 'Registered Domain Host',
      status: 'pass',
      detail: `Standard hostname (${domainParts.registeredDomain}).`,
    });
  }

  // 4. Structural checks (length, subdomains, port, trailing dot)
  if (hasTrailingDot) {
    observations.push({
      label: 'Trailing Dot FQDN',
      value: rawHost,
      detail: 'Hostname ends with a trailing dot, which occasionally bypasses naive string matchers.',
      status: 'info',
    });
  }

  if (submittedUrl.length >= 120) {
    rawIndicators.push({
      title: 'Unusually Long URL',
      category: 'structure',
      severity: submittedUrl.length >= 220 ? 'high' : 'medium',
      evidence: `${submittedUrl.length} characters (${submittedUrl.slice(0, 72)}...)`,
      explanation:
        'Very long URLs can push the real destination domain off-screen on mobile devices or hide redirect/tracking payloads.',
      recommendedAction: 'Inspect the registered domain carefully before clicking.',
      baseWeight: 12,
    });
  }

  if (domainParts.subdomainDepth >= 3) {
    rawIndicators.push({
      title: 'Deep Subdomain Nesting',
      category: 'structure',
      severity: domainParts.subdomainDepth >= 4 ? 'high' : 'medium',
      evidence: `${domainParts.subdomain} → ${domainParts.registeredDomain}`,
      explanation: `Contains ${domainParts.subdomainDepth} subdomain levels. Attackers place trusted brand words in subdomains while registering a separate root domain.`,
      recommendedAction: 'Focus on the last two domain labels before the first "/" (the registered domain).',
      baseWeight: 14,
    });
    checks.push({
      id: 'subdomains',
      label: 'Subdomain Depth',
      status: 'warn',
      detail: `${domainParts.subdomainDepth} nested subdomain labels.`,
    });
  } else {
    checks.push({
      id: 'subdomains',
      label: 'Subdomain Depth',
      status: 'pass',
      detail: domainParts.subdomainDepth === 0 ? 'No subdomains.' : `${domainParts.subdomainDepth} subdomain level(s).`,
    });
  }

  if (parsed.port && !['80', '443'].includes(parsed.port)) {
    rawIndicators.push({
      title: 'Non-Standard Port',
      category: 'structure',
      severity: 'medium',
      evidence: `:${parsed.port}`,
      explanation: `Uses uncommon port ${parsed.port} instead of standard web ports 80/443.`,
      recommendedAction: 'Verify why a public service requires a custom port.',
      baseWeight: 14,
    });
  }

  // 5. Punycode / IDN homograph & encoding anomalies
  if (metrics.isPunycode || metrics.isMixedScript) {
    rawIndicators.push({
      title: metrics.isMixedScript ? 'Mixed-Script Homograph Risk' : 'Punycode / IDN Domain',
      category: 'encoding',
      severity: 'high',
      evidence: cleanHost,
      explanation:
        'Punycode (xn--) or mixed writing scripts can make deceptive characters visually resemble trusted brand letters.',
      recommendedAction: 'Verify the exact spelled domain independently by typing it manually.',
      baseWeight: 22,
    });
    checks.push({
      id: 'encoding',
      label: 'Character Encoding Hygiene',
      status: 'fail',
      detail: 'Contains Punycode or mixed-script hostname characters.',
    });
  } else if (metrics.doubleEncodedCount > 0 || /%00|%2f|%5c/i.test(submittedUrl)) {
    rawIndicators.push({
      title: 'Layered Encoding or Delimiter Obfuscation',
      category: 'encoding',
      severity: 'high',
      evidence: (doubleEncodedMatches[0] ?? submittedUrl.match(/%00|%2f|%5c/i)?.[0] ?? '%'),
      explanation:
        'Double percent-encoding (%25xx) or encoded path/null delimiters are commonly used to conceal redirect destinations or bypass filters.',
      recommendedAction: 'Do not open heavily encoded links from untrusted messages.',
      baseWeight: 20,
    });
    checks.push({
      id: 'encoding',
      label: 'Character Encoding Hygiene',
      status: 'warn',
      detail: `${metrics.percentEncodedCount} encoded sequence(s), ${metrics.doubleEncodedCount} double-encoded.`,
    });
  } else if (metrics.percentEncodedCount >= 6) {
    rawIndicators.push({
      title: 'Heavy Percent-Encoding',
      category: 'encoding',
      severity: 'low',
      evidence: `${metrics.percentEncodedCount} encoded sequences`,
      explanation: 'High count of percent-encoded characters can obscure path or parameter intent.',
      recommendedAction: 'Confirm the link destination independently.',
      baseWeight: 10,
    });
    checks.push({
      id: 'encoding',
      label: 'Character Encoding Hygiene',
      status: 'warn',
      detail: `${metrics.percentEncodedCount} percent-encoded sequences.`,
    });
  } else {
    checks.push({
      id: 'encoding',
      label: 'Character Encoding Hygiene',
      status: 'pass',
      detail: 'No Punycode, mixed scripts, or double-encoding detected.',
    });
  }

  // 6. URL Shorteners
  if (KNOWN_SHORTENERS.has(domainParts.registeredDomain)) {
    rawIndicators.push({
      title: 'URL Shortener Conceals Destination',
      category: 'structure',
      severity: 'medium',
      evidence: domainParts.registeredDomain,
      explanation:
        'Shortened links hide the actual destination domain until visited. This prevents static verification of where the link leads.',
      recommendedAction: 'Use caution with shortened URLs in official scholarship, job, or banking messages.',
      baseWeight: 16,
    });
    observations.push({
      label: 'URL Shortener',
      value: domainParts.registeredDomain,
      detail: 'Actual destination cannot be determined without visiting (not performed).',
      status: 'warn',
    });
  }

  // 7. Brand impersonation, leetspeak, and typosquatting
  const hostLabels = cleanHost.split('.').filter(Boolean);
  const subLabels = domainParts.subdomain ? domainParts.subdomain.split('.').filter(Boolean) : [];
  let matchedOfficialBrand: WatchedBrand | null = null;
  let impersonationFlagged = false;

  for (const brand of WATCHED_BRANDS) {
    if (isOfficialForBrand(domainParts.registeredDomain, brand)) {
      matchedOfficialBrand = brand;
      continue;
    }
    const foldedSub = subLabels.map((l) => foldLeetspeak(l));
    const regBase = domainParts.registeredDomain.split('.')[0] ?? '';
    const foldedReg = foldLeetspeak(regBase);

    // Subdomain spoofing (e.g. google.com.evil.xyz or paypal-verify.example.com)
    if (subLabels.some((l) => tokenMatchesBrand(l, brand)) || foldedSub.some((l) => tokenMatchesBrand(l, brand))) {
      impersonationFlagged = true;
      rawIndicators.push({
        title: `Possible ${brand.label} Subdomain Impersonation`,
        category: 'impersonation',
        severity: 'high',
        evidence: `${domainParts.subdomain} on ${domainParts.registeredDomain}`,
        explanation: `References "${brand.label}" in a subdomain while the actual registered domain is "${domainParts.registeredDomain}".`,
        recommendedAction: `Visit ${brand.officialDomains[0]} directly instead of following this link.`,
        baseWeight: 26,
      });
      break;
    }

    // Direct or leetspeak spoofing in registered domain (e.g. micros0ft-portal.xyz)
    if (
      (tokenMatchesBrand(regBase, brand) || tokenMatchesBrand(foldedReg, brand)) &&
      !isOfficialForBrand(domainParts.registeredDomain, brand)
    ) {
      impersonationFlagged = true;
      const isLeet = !tokenMatchesBrand(regBase, brand) && tokenMatchesBrand(foldedReg, brand);
      rawIndicators.push({
        title: isLeet
          ? `Leetspeak Lookalike of ${brand.label}`
          : `Possible ${brand.label} Domain Lookalike`,
        category: 'impersonation',
        severity: isLeet ? 'critical' : 'high',
        evidence: domainParts.registeredDomain,
        explanation: isLeet
          ? `Uses character substitutions (e.g. 0/o, 1/l, rn/m) in "${domainParts.registeredDomain}" to mimic "${brand.label}".`
          : `Embeds "${brand.label}" inside an unofficial registered domain "${domainParts.registeredDomain}".`,
        recommendedAction: `Do not enter credentials here. Official site: ${brand.officialDomains[0]}.`,
        baseWeight: isLeet ? 30 : 25,
      });
      break;
    }

    // Single-character Levenshtein typosquatting (skip very short tokens)
    if (brand.token.length >= 5 && regBase.length >= 4 && Math.abs(regBase.length - brand.token.length) <= 1) {
      const dist = levenshtein(foldedReg, brand.token);
      if (dist === 1) {
        impersonationFlagged = true;
        rawIndicators.push({
          title: `Possible Typosquatting of ${brand.label}`,
          category: 'impersonation',
          severity: 'critical',
          evidence: `${domainParts.registeredDomain} (1-edit from "${brand.token}")`,
          explanation: `The domain label "${regBase}" differs from "${brand.label}" by a single character.`,
          recommendedAction: `Double-check spelling and navigate manually to ${brand.officialDomains[0]}.`,
          baseWeight: 28,
        });
        break;
      }
    }
  }

  // Misleading institutional terms (.gov/.edu inside non-official domains)
  if (
    !impersonationFlagged &&
    !matchedOfficialBrand &&
    !domainParts.tld.includes('gov') &&
    !domainParts.tld.includes('edu') &&
    !domainParts.tld.includes('ac.') &&
    hostLabels.slice(0, -1).some((lbl) => /^(gov|edu|ministry|embassy|scholarship)-|-(gov|edu)$/.test(lbl))
  ) {
    rawIndicators.push({
      title: 'Misleading Institutional Keyword in Hostname',
      category: 'impersonation',
      severity: 'medium',
      evidence: cleanHost,
      explanation: 'Contains government or academic terminology inside a non-official commercial domain.',
      recommendedAction: 'Confirm whether the institution actually operates this domain.',
      baseWeight: 18,
    });
  }

  checks.push({
    id: 'brand',
    label: 'Brand / Lookalike Check',
    status: impersonationFlagged ? 'fail' : 'pass',
    detail: impersonationFlagged
      ? 'Potential lookalike or impersonation pattern detected.'
      : matchedOfficialBrand
        ? `Matches official domain pattern for ${matchedOfficialBrand.label} (static check only).`
        : 'No watched brand impersonation pattern matched.',
  });

  // 8. Suspicious paths, extensions, and query parameters
  const lowerPath = parsed.pathname.toLowerCase();
  if (!matchedOfficialBrand) {
    const matchedKeyword = SUSPICIOUS_PATH_KEYWORDS.find((kw) => lowerPath.includes(kw));
    if (matchedKeyword) {
      rawIndicators.push({
        title: 'Sensitive Action Keyword in Path',
        category: 'path_query',
        severity: 'medium',
        evidence: `${parsed.pathname.slice(0, 80)} ("${matchedKeyword}")`,
        explanation: `Path contains "${matchedKeyword}", frequently seen on credential-harvesting or advance-fee lures.`,
        recommendedAction: 'Verify the registered domain belongs to the claimed organization before entering data.',
        baseWeight: 14,
      });
    } else if (impersonationFlagged) {
      const hostKeyword = SUSPICIOUS_PATH_KEYWORDS.find((kw) => cleanHost.includes(kw));
      if (hostKeyword) {
        rawIndicators.push({
          title: 'Sensitive Action Keyword in Lookalike Hostname',
          category: 'path_query',
          severity: 'medium',
          evidence: `${cleanHost} ("${hostKeyword}")`,
          explanation: `Unofficial hostname combines "${hostKeyword}" with a brand-impersonating domain pattern.`,
          recommendedAction: 'Do not enter credentials on unofficial lookalike hostnames.',
          baseWeight: 14,
        });
      }
    }
  }

  if (DOUBLE_EXT_RE.test(lowerPath)) {
    rawIndicators.push({
      title: 'Disguised Double File Extension',
      category: 'path_query',
      severity: 'critical',
      evidence: pathSegments[pathSegments.length - 1] ?? lowerPath,
      explanation: 'The path pairs a document extension with an executable extension to disguise malware.',
      recommendedAction: 'Never download or open double-extension files from unsolicited links.',
      baseWeight: 30,
    });
  } else if (RISKY_SINGLE_EXT_RE.test(lowerPath)) {
    rawIndicators.push({
      title: 'Executable Download Extension',
      category: 'path_query',
      severity: 'high',
      evidence: pathSegments[pathSegments.length - 1] ?? lowerPath,
      explanation: 'Link points directly to an executable or script file extension.',
      recommendedAction: 'Avoid downloading executables from untrusted emails or messages.',
      baseWeight: 20,
    });
  }

  for (const [k, v] of queryParams) {
    const kl = k.toLowerCase();
    if (REDIRECT_PARAM_NAMES.has(kl) && /^(https?:)?\/\//i.test(v)) {
      rawIndicators.push({
        title: 'Possible Open-Redirect Parameter',
        category: 'path_query',
        severity: 'medium',
        evidence: `${k}=${v.slice(0, 70)}`,
        explanation: `Query parameter "${k}" contains another full URL, which can bounce visitors to an unexpected site.`,
        recommendedAction: 'Inspect the embedded target URL carefully.',
        baseWeight: 16,
      });
      break;
    }
    if (SENSITIVE_QUERY_NAMES.has(kl)) {
      rawIndicators.push({
        title: 'Sensitive Parameter Name in Query String',
        category: 'path_query',
        severity: 'medium',
        evidence: `${k}=...`,
        explanation: `Query parameter "${k}" suggests credentials, OTP, or personal data may be passed in the URL.`,
        recommendedAction: 'Never send passwords, OTPs, or ID numbers through URL query strings.',
        baseWeight: 16,
      });
      break;
    }
  }

  // Noisy hyphen/digit hostname on non-official domain
  if (!matchedOfficialBrand && !isLocalOrIp && (metrics.hyphenCount >= 3 || metrics.digitCountInHost >= 5)) {
    rawIndicators.push({
      title: 'Noisy Hyphenated or Numeric Hostname',
      category: 'structure',
      severity: 'low',
      evidence: cleanHost,
      explanation: `Contains ${metrics.hyphenCount} hyphens and ${metrics.digitCountInHost} digits, common in auto-generated domains.`,
      recommendedAction: 'Confirm the sender through an official published website.',
      baseWeight: 10,
    });
  }

  // Frequently abused TLD (contextual only — low weight)
  if (domainParts.tld && ABUSED_TLDS.has(domainParts.tld)) {
    rawIndicators.push({
      title: 'Frequently Abused Top-Level Domain',
      category: 'structure',
      severity: 'low',
      evidence: `.${domainParts.tld}`,
      explanation: `The .${domainParts.tld} extension is statistically inexpensive and commonly seen in disposable domains, though legitimate sites also use it.`,
      recommendedAction: 'Verify domain ownership independently before trusting.',
      baseWeight: 10,
    });
    observations.push({
      label: 'TLD Context',
      value: `.${domainParts.tld}`,
      detail: 'TLD observation alone does not confirm malicious intent.',
      status: 'warn',
    });
  }

  observations.push({
    label: 'Path & Query Structure',
    value: `${metrics.pathDepth} path segment(s) · ${metrics.queryParamCount} param(s)`,
    detail: `Total length: ${metrics.totalLength} chars · Host entropy: ${metrics.hostnameEntropy}`,
    status: 'info',
  });

  const scored = scoreIndicators(rawIndicators);
  const riskLevel = mapScoreToLevel(scored.score);

  const recommendedActions: string[] = [];
  if (riskLevel === 'critical' || riskLevel === 'high') {
    recommendedActions.push(
      'Do not open this link or enter passwords, OTP codes, payment details, or personal documents.'
    );
  }
  if (impersonationFlagged) {
    recommendedActions.push(
      'Manually type the organization’s official website address in your browser instead of using this link.'
    );
  }
  if (hostTarget.ssrfClass !== 'none') {
    recommendedActions.push(
      'Internal/private network addresses are blocked from backend inspection and should never be opened from external messages.'
    );
  }
  recommendedActions.push(
    'Remember that static URL inspection cannot detect compromised legitimate websites or verify active phishing pages.'
  );

  return {
    submittedUrl,
    validSyntax: true,
    methodologyVersion: URL_METHODOLOGY_VERSION,
    analyzedAt: new Date().toISOString(),
    staticOnly: true,
    liveReputationChecked: false,
    ssrfTargetClass: hostTarget.ssrfClass,
    ...(ssrfBlockedReason ? { ssrfBlockedReason } : {}),
    reputationNotice: URL_REPUTATION_NOTICES[language],
    heuristicDisclaimer: URL_HEURISTIC_DISCLAIMERS[language],
    riskScore: scored.score,
    riskLevel,
    riskReason: URL_RISK_LEVEL_REASONS[language][riskLevel],
    components,
    metrics,
    observations,
    indicators: scored.indicators,
    checks,
    recommendedActions,
    limitations: [
      URL_REPUTATION_NOTICES[language],
      URL_HEURISTIC_DISCLAIMERS[language],
      'Redirects, hosted page content, and TLS certificate issuer details are intentionally NOT fetched.',
    ],
    rawSum: scored.rawSum,
    cappedSum: scored.cappedSum,
  };
}

export function extractUrlsFromText(text: string, maxUrls = 5): string[] {
  const regex = /https?:\/\/[^\s<>"'`)\]]+/gi;
  const matches = text.match(regex) ?? [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of matches) {
    const cleaned = raw.replace(/[.,;:!?]+$/, '');
    if (!cleaned || seen.has(cleaned)) continue;
    seen.add(cleaned);
    out.push(cleaned);
    if (out.length >= maxUrls) break;
  }
  return out;
}
