import {
  GeminiExtractionSchema,
  type DetectedScript,
  type EvidenceSpan,
  type GeminiExtraction,
  type IndicatorType,
  type ObservedEvidenceItem,
  type RawFinding,
  type RejectedEvidenceEntry,
  type UnverifiedClaimItem,
  type ValidationAudit,
} from '../shared/types.ts';

export type ValidationErrorCode = 'INVALID_MODEL_JSON' | 'INVALID_MODEL_SCHEMA';

export interface SafeSchemaIssue {
  path: string;
  code: string;
}

export class ModelValidationError extends Error {
  code: ValidationErrorCode;
  issues: SafeSchemaIssue[];
  constructor(code: ValidationErrorCode, message: string, issues: SafeSchemaIssue[] = []) {
    super(message);
    this.name = 'ModelValidationError';
    this.code = code;
    this.issues = issues;
  }
}

const PLACEHOLDER_EXCERPT_RE =
  /^(n\/?a|none|not applicable|unknown|sample|example|quote here|excerpt here|\.\.\.+|-+|—+)$/i;

function foldChar(ch: string): string {
  // Smart quotes & dashes
  if (ch === '\u2018' || ch === '\u2019' || ch === '\u02BC') return "'";
  if (ch === '\u201C' || ch === '\u201D') return '"';
  if (ch === '\u2013' || ch === '\u2014' || ch === '\u2212') return '-';
  // Common Arabic / Urdu orthographic variants
  if (ch === '\u064A' || ch === '\u0649') return '\u06CC'; // ي / ى -> ی
  if (ch === '\u0643') return '\u06A9'; // ك -> ک
  if (ch === '\u06C0' || ch === '\u0629') return '\u06C1'; // ۀ / ة -> ہ
  if (ch === '\u0647') return '\u06C1'; // ه -> ہ
  if (ch === '\u0623' || ch === '\u0625' || ch === '\u0622') return '\u0627'; // أ إ آ -> ا
  return ch;
}

/**
 * Normalizes text for evidence comparison while tracking an exact map from
 * each normalized character index back to UTF-16 code-unit offsets in `raw`.
 */
function normalizeWithOffsetMap(raw: string): {
  norm: string;
  starts: number[];
  ends: number[];
} {
  let norm = '';
  const starts: number[] = [];
  const ends: number[] = [];
  let prevWasSpace = false;

  let i = 0;
  while (i < raw.length) {
    const cp = raw.codePointAt(i);
    if (cp === undefined) break;
    const chLen = cp > 0xffff ? 2 : 1;
    const rawSlice = raw.slice(i, i + chLen);
    const nfc = rawSlice.normalize('NFC');

    // Strip invisible zero-width joiners/controls only for comparison
    if (/^[\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]$/.test(nfc)) {
      i += chLen;
      continue;
    }

    if (/\s/.test(nfc)) {
      if (!prevWasSpace && norm.length > 0) {
        norm += ' ';
        starts.push(i);
        ends.push(i + chLen);
        prevWasSpace = true;
      }
      i += chLen;
      continue;
    }

    prevWasSpace = false;
    for (const c of nfc) {
      const folded = foldChar(c).toLowerCase();
      for (const f of folded) {
        norm += f;
        starts.push(i);
        ends.push(i + chLen);
      }
    }
    i += chLen;
  }

  // Trim trailing space
  while (norm.endsWith(' ')) {
    norm = norm.slice(0, -1);
    starts.pop();
    ends.pop();
  }

  return { norm, starts, ends };
}

function normalizeSimple(text: string): string {
  return normalizeWithOffsetMap(text.normalize('NFC')).norm;
}

function countSubstantiveChars(text: string): number {
  const matches = text.match(/[\p{L}\p{N}]/gu);
  return matches ? matches.length : 0;
}

function isPlaceholderExcerpt(excerpt: string): boolean {
  const trimmed = excerpt.trim();
  if (PLACEHOLDER_EXCERPT_RE.test(trimmed)) return true;
  if (countSubstantiveChars(trimmed) < 3) return true;
  return false;
}

/**
 * Verifies that `excerpt` occurs verbatim (up to whitespace, case, NFC, and
 * common Urdu/Arabic orthographic variants) inside `source`. Supports ordered
 * ellipsis-split multi-part excerpts (e.g. "send $50 ... within 2 hours").
 */
export function locateEvidenceSpan(source: string, excerpt: string): EvidenceSpan | null {
  const trimmed = excerpt.trim();
  if (!trimmed || countSubstantiveChars(trimmed) < 3) return null;

  // Fast path: exact UTF-16 match
  const exactIdx = source.indexOf(trimmed);
  if (exactIdx !== -1) {
    return {
      start: exactIdx,
      end: exactIdx + trimmed.length,
      matchedText: source.slice(exactIdx, exactIdx + trimmed.length),
    };
  }

  // Case-insensitive exact match when lengths align
  const lowerIdx = source.toLowerCase().indexOf(trimmed.toLowerCase());
  if (lowerIdx !== -1 && source.length === source.toLowerCase().length) {
    return {
      start: lowerIdx,
      end: lowerIdx + trimmed.length,
      matchedText: source.slice(lowerIdx, lowerIdx + trimmed.length),
    };
  }

  // Normalized offset-tracked match
  const sourceMap = normalizeWithOffsetMap(source);
  const normNeedle = normalizeSimple(trimmed);
  if (normNeedle.length >= 3) {
    const idx = sourceMap.norm.indexOf(normNeedle);
    if (idx !== -1) {
      const start = sourceMap.starts[idx] ?? 0;
      const end = sourceMap.ends[idx + normNeedle.length - 1] ?? start;
      if (end > start && end <= source.length) {
        return {
          start,
          end,
          matchedText: source.slice(start, end),
        };
      }
    }
  }

  // Ordered ellipsis-split match (rejects out-of-order fragments)
  if (/(\.\.\.|…)/.test(trimmed)) {
    const parts = trimmed
      .split(/\s*(?:\.\.\.|…)\s*/)
      .map((part) => part.trim())
      .filter((part) => countSubstantiveChars(part) >= 3);

    if (parts.length >= 2) {
      let cursor = 0;
      let firstStart = -1;
      let lastEnd = -1;

      for (const part of parts) {
        const normPart = normalizeSimple(part);
        if (normPart.length < 3) return null;
        const found = sourceMap.norm.indexOf(normPart, cursor);
        if (found === -1) return null;
        const partStart = sourceMap.starts[found];
        const partEnd = sourceMap.ends[found + normPart.length - 1];
        if (partStart === undefined || partEnd === undefined) return null;
        if (firstStart === -1) firstStart = partStart;
        lastEnd = partEnd;
        cursor = found + normPart.length;
      }

      if (firstStart !== -1 && lastEnd > firstStart && lastEnd <= source.length) {
        // Guard against overly huge gap spans while still matching paragraphs
        return {
          start: firstStart,
          end: lastEnd,
          matchedText: source.slice(firstStart, Math.min(lastEnd, firstStart + 420)),
        };
      }
    }
  }

  return null;
}

export function parseStrictModelJson(rawText: string | undefined | null): unknown {
  if (!rawText || typeof rawText !== 'string') {
    throw new ModelValidationError('INVALID_MODEL_JSON', 'Model returned an empty response.');
  }
  const trimmed = rawText.trim();
  if (!trimmed) {
    throw new ModelValidationError('INVALID_MODEL_JSON', 'Model returned a blank response.');
  }
  // Reject markdown code fences or prose wrapping JSON
  if (trimmed.startsWith('```') || !trimmed.startsWith('{') || !trimmed.endsWith('}')) {
    throw new ModelValidationError(
      'INVALID_MODEL_JSON',
      'Model output was not a strict JSON object.'
    );
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    throw new ModelValidationError('INVALID_MODEL_JSON', 'Model output failed JSON.parse.');
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new ModelValidationError(
      'INVALID_MODEL_JSON',
      'Model output root must be a plain JSON object.'
    );
  }
  return parsed;
}

/**
 * Removes ONLY genuinely absent optional fields emitted as `null` or `""`
 * by structured JSON generators, without weakening required fields, enums,
 * or non-empty excerpt validation.
 */
function stripEmptyOptionalFields(parsed: unknown): unknown {
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return parsed;
  }
  const obj = { ...(parsed as Record<string, unknown>) };

  if (obj.promptInjectionDetected === null) {
    delete obj.promptInjectionDetected;
  }
  if (
    obj.promptInjectionExcerpt === null ||
    (typeof obj.promptInjectionExcerpt === 'string' && obj.promptInjectionExcerpt.trim() === '')
  ) {
    delete obj.promptInjectionExcerpt;
  }
  if (Array.isArray(obj.unverifiedClaims)) {
    obj.unverifiedClaims = obj.unverifiedClaims.map((entry) => {
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return entry;
      const copy = { ...(entry as Record<string, unknown>) };
      if (
        copy.excerpt === null ||
        (typeof copy.excerpt === 'string' && copy.excerpt.trim() === '')
      ) {
        delete copy.excerpt;
      }
      return copy;
    });
  }
  return obj;
}

export function validateExtractionSchema(parsed: unknown): GeminiExtraction {
  const normalized = stripEmptyOptionalFields(parsed);
  const result = GeminiExtractionSchema.safeParse(normalized);
  if (!result.success) {
    const safeIssues: SafeSchemaIssue[] = result.error.issues.slice(0, 8).map((issue) => ({
      path: issue.path.join('.') || 'root',
      code: issue.code,
    }));
    const summary = safeIssues.map((i) => `${i.path}:${i.code}`).join(', ');
    throw new ModelValidationError(
      'INVALID_MODEL_SCHEMA',
      `Invalid model schema (${summary})`,
      safeIssues
    );
  }
  return result.data;
}

function previewExcerpt(excerpt: string): string {
  const single = excerpt.replace(/\s+/g, ' ').trim();
  return single.length > 80 ? `${single.slice(0, 77)}...` : single;
}

function deduplicateStrings(items: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of items) {
    const key = normalizeSimple(item);
    if (key.length < 3 || seen.has(key)) continue;
    seen.add(key);
    out.push(item.trim());
  }
  return out;
}

function tokenOverlapRatio(a: string, b: string): number {
  const tokA = new Set(normalizeSimple(a).split(/\s+/).filter(Boolean));
  const tokB = new Set(normalizeSimple(b).split(/\s+/).filter(Boolean));
  if (tokA.size === 0 || tokB.size === 0) return 0;
  let shared = 0;
  for (const t of tokA) {
    if (tokB.has(t)) shared += 1;
  }
  return shared / Math.min(tokA.size, tokB.size);
}

export interface GroundedFinding {
  indicatorType: IndicatorType;
  severity: RawFinding['severity'];
  title: string;
  excerpt: string;
  span: EvidenceSpan;
  explanation: string;
  whyItMatters: string;
  recommendedAction: string;
}

export interface ValidatedExtractionBundle {
  summary: string;
  observedEvidence: ObservedEvidenceItem[];
  groundedFindings: GroundedFinding[];
  unverifiedClaims: UnverifiedClaimItem[];
  missingInformation: string[];
  legitimateSignals: string[];
  recommendedActions: string[];
  analysisLimitations: string[];
  modelInjectionFlagged: boolean;
  validationAudit: ValidationAudit;
}

export function validateAndGroundModelResponse(params: {
  rawModelText: string | undefined;
  sourceText: string;
  invisibleCharsStripped: number;
  heuristicInjectionSignals: string[];
  detectedScript: DetectedScript;
}): ValidatedExtractionBundle {
  const parsed = parseStrictModelJson(params.rawModelText);
  const extracted = validateExtractionSchema(parsed);

  const rejectedEntries: RejectedEvidenceEntry[] = [];
  let discardedQuotes = 0;
  let deduplicatedFindings = 0;

  // 1. Ground Observed Evidence
  const observedEvidence: ObservedEvidenceItem[] = [];
  const seenObservedKeys = new Set<string>();
  for (const item of extracted.observedEvidence) {
    if (isPlaceholderExcerpt(item.excerpt)) {
      discardedQuotes += 1;
      rejectedEntries.push({
        source: 'observed_evidence',
        reason: 'placeholder',
        excerptPreview: previewExcerpt(item.excerpt),
      });
      continue;
    }
    const span = locateEvidenceSpan(params.sourceText, item.excerpt);
    if (!span) {
      discardedQuotes += 1;
      rejectedEntries.push({
        source: 'observed_evidence',
        reason: 'not_found_in_source',
        excerptPreview: previewExcerpt(item.excerpt),
      });
      continue;
    }
    const key = `${item.category}|${normalizeSimple(span.matchedText)}`;
    if (seenObservedKeys.has(key)) {
      rejectedEntries.push({
        source: 'observed_evidence',
        reason: 'duplicate',
        excerptPreview: previewExcerpt(span.matchedText),
      });
      continue;
    }
    seenObservedKeys.add(key);
    observedEvidence.push({
      id: `OE-${observedEvidence.length + 1}`,
      category: item.category,
      // Always preserve exact verbatim substring from original text
      excerpt: span.matchedText,
      fact: item.fact.trim(),
      span,
    });
  }

  // 2. Ground AI-interpreted Findings & deduplicate
  const groundedFindings: GroundedFinding[] = [];
  for (const finding of extracted.findings) {
    if (isPlaceholderExcerpt(finding.excerpt)) {
      discardedQuotes += 1;
      rejectedEntries.push({
        source: 'finding',
        reason: 'placeholder',
        excerptPreview: previewExcerpt(finding.excerpt),
      });
      continue;
    }
    const span = locateEvidenceSpan(params.sourceText, finding.excerpt);
    if (!span) {
      discardedQuotes += 1;
      rejectedEntries.push({
        source: 'finding',
        reason: 'not_found_in_source',
        excerptPreview: previewExcerpt(finding.excerpt),
      });
      continue;
    }
    const isDuplicate = groundedFindings.some(
      (existing) =>
        existing.indicatorType === finding.indicatorType &&
        (normalizeSimple(existing.span.matchedText) === normalizeSimple(span.matchedText) ||
          tokenOverlapRatio(existing.span.matchedText, span.matchedText) >= 0.85)
    );
    if (isDuplicate) {
      deduplicatedFindings += 1;
      rejectedEntries.push({
        source: 'finding',
        reason: 'duplicate',
        excerptPreview: previewExcerpt(span.matchedText),
      });
      continue;
    }

    groundedFindings.push({
      indicatorType: finding.indicatorType,
      severity: finding.severity,
      title: finding.title.trim(),
      // Exact verbatim substring — never translated or altered
      excerpt: span.matchedText,
      span,
      explanation: finding.explanation.trim(),
      whyItMatters: finding.whyItMatters.trim(),
      recommendedAction: finding.recommendedAction.trim(),
    });
  }

  // 3. Unverified claims — keep claim & reason, only retain excerpt if verbatim
  const unverifiedClaims: UnverifiedClaimItem[] = [];
  const seenClaims = new Set<string>();
  for (const item of extracted.unverifiedClaims) {
    const key = normalizeSimple(item.claim);
    if (seenClaims.has(key)) continue;
    seenClaims.add(key);
    let verifiedExcerpt: string | undefined;
    if (item.excerpt && !isPlaceholderExcerpt(item.excerpt)) {
      const span = locateEvidenceSpan(params.sourceText, item.excerpt);
      if (span) verifiedExcerpt = span.matchedText;
    }
    unverifiedClaims.push({
      claim: item.claim.trim(),
      reason: item.reason.trim(),
      ...(verifiedExcerpt ? { excerpt: verifiedExcerpt } : {}),
    });
  }

  // 4. Optional model prompt-injection flag must also be grounded if excerpt provided
  let modelInjectionFlagged = false;
  if (extracted.promptInjectionDetected) {
    if (extracted.promptInjectionExcerpt) {
      const span = locateEvidenceSpan(params.sourceText, extracted.promptInjectionExcerpt);
      if (span) {
        modelInjectionFlagged = true;
      } else {
        rejectedEntries.push({
          source: 'prompt_injection',
          reason: 'not_found_in_source',
          excerptPreview: previewExcerpt(extracted.promptInjectionExcerpt),
        });
      }
    } else {
      modelInjectionFlagged = params.heuristicInjectionSignals.length > 0;
    }
  }

  const validationAudit: ValidationAudit = {
    jsonValid: true,
    schemaValid: true,
    observedSubmitted: extracted.observedEvidence.length,
    observedAccepted: observedEvidence.length,
    findingsSubmitted: extracted.findings.length,
    findingsAccepted: groundedFindings.length,
    discardedQuotes,
    deduplicatedFindings,
    invisibleCharsStripped: params.invisibleCharsStripped,
    heuristicInjectionSignals: params.heuristicInjectionSignals,
    modelInjectionFlagged,
    detectedScript: params.detectedScript,
    rejectedEntries,
  };

  return {
    summary: extracted.summary.trim(),
    observedEvidence,
    groundedFindings,
    unverifiedClaims,
    missingInformation: deduplicateStrings(extracted.missingInformation),
    legitimateSignals: deduplicateStrings(extracted.legitimateSignals),
    recommendedActions: deduplicateStrings(extracted.recommendedActions),
    analysisLimitations: deduplicateStrings(extracted.analysisLimitations),
    modelInjectionFlagged,
    validationAudit,
  };
}
