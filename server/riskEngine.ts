import type {
  DeductionFamily,
  IndicatorType,
  Language,
  RiskAssessment,
  RiskLevel,
  ScoreBreakdownItem,
  Severity,
  VerifiedFinding,
} from '../shared/types.ts';
import {
  RISK_DISCLAIMERS,
  RISK_FALLBACK_RECOMMENDATIONS,
  RISK_LEVEL_REASONS,
} from './i18n.ts';
import type { GroundedFinding } from './validator.ts';

export const METHODOLOGY_VERSION = 'v1.1';

export interface IndicatorRule {
  type: IndicatorType;
  label: string;
  family: DeductionFamily;
  baseWeight: number;
  description: string;
}

export const INDICATOR_RULES: Record<IndicatorType, IndicatorRule> = {
  credential_theft: {
    type: 'credential_theft',
    label: 'Credential Theft Attempt',
    family: 'credential_harvest',
    baseWeight: 30,
    description: 'Requests passwords, PINs, OTP codes, recovery codes, or direct login credentials.',
  },
  advance_fee_request: {
    type: 'advance_fee_request',
    label: 'Suspicious Advance Fee Request',
    family: 'financial_extraction',
    baseWeight: 28,
    description:
      'Demands deceptive upfront release, seat-lock, visa, or onboarding fees (especially via personal channels, secrecy, or pressure) — not standard published university application fees on official portals.',
  },
  unusual_payment_method: {
    type: 'unusual_payment_method',
    label: 'Unusual Payment Instruction',
    family: 'financial_extraction',
    baseWeight: 22,
    description: 'Requests cryptocurrency, gift cards, wire transfers, or personal wallet payments.',
  },
  sensitive_info_request: {
    type: 'sensitive_info_request',
    label: 'Sensitive Data Request',
    family: 'credential_harvest',
    baseWeight: 20,
    description: 'Asks for passport scans, national IDs, bank account numbers, or SSN/tax details.',
  },
  deceptive_link: {
    type: 'deceptive_link',
    label: 'Deceptive or Obfuscated Link',
    family: 'deceptive_link',
    baseWeight: 22,
    description: 'Contains lookalike domains, shortened redirects, IP hosts, or suspicious links.',
  },
  impersonation: {
    type: 'impersonation',
    label: 'Impersonation Indicator',
    family: 'identity_deception',
    baseWeight: 20,
    description: 'Claims authority or official identity inconsistent with contact domain or tone.',
  },
  artificial_urgency: {
    type: 'artificial_urgency',
    label: 'Artificial Urgency / Pressure',
    family: 'urgency_pressure',
    baseWeight: 14,
    description: 'Applies tight deadlines, threats of suspension, or fear-based pressure to act quickly.',
  },
  unrealistic_promise: {
    type: 'unrealistic_promise',
    label: 'Unrealistic Promise',
    family: 'offer_anomaly',
    baseWeight: 16,
    description: 'Guarantees selection, unusually high pay for minimal work, or effortless returns.',
  },
  suspicious_contact_channel: {
    type: 'suspicious_contact_channel',
    label: 'Suspicious Contact Channel',
    family: 'channel_anomaly',
    baseWeight: 12,
    description: 'Directs official business to free personal webmail or private messaging apps.',
  },
  unsolicited_offer_anomaly: {
    type: 'unsolicited_offer_anomaly',
    label: 'Unsolicited Offer Anomaly',
    family: 'offer_anomaly',
    baseWeight: 10,
    description: 'Notifies the recipient of selection or rewards without a clear application record.',
  },
  language_manipulation: {
    type: 'language_manipulation',
    label: 'Manipulative Framing',
    family: 'urgency_pressure',
    baseWeight: 8,
    description: 'Uses secrecy demands, emotional leverage, or coercive framing (never grammar/accent alone).',
  },
};

export const SEVERITY_MULTIPLIERS: Record<Severity, number> = {
  low: 0.6,
  medium: 1.0,
  high: 1.25,
  critical: 1.4,
};

export const FAMILY_CAPS: Record<DeductionFamily, number> = {
  credential_harvest: 48,
  financial_extraction: 48,
  deceptive_link: 34,
  identity_deception: 30,
  urgency_pressure: 22,
  offer_anomaly: 20,
  channel_anomaly: 18,
};

export const SECONDARY_FAMILY_FACTOR = 0.35;
export const CROSS_FAMILY_SAME_QUOTE_FACTOR = 0.35;

export function mapScoreToRiskLevel(score: number): Exclude<RiskLevel, 'insufficient_evidence'> {
  if (score >= 75) return 'critical';
  if (score >= 50) return 'high';
  if (score >= 25) return 'medium';
  return 'low';
}

function round1(val: number): number {
  return Math.round(val * 10) / 10;
}

function countWords(text: string): number {
  const tokens = text.trim().split(/\s+/).filter(Boolean);
  return tokens.length;
}

function spansOverlapStrongly(
  a: { start: number; end: number },
  b: { start: number; end: number }
): boolean {
  const overlapStart = Math.max(a.start, b.start);
  const overlapEnd = Math.min(a.end, b.end);
  if (overlapEnd <= overlapStart) return false;
  const overlapLen = overlapEnd - overlapStart;
  const minLen = Math.min(a.end - a.start, b.end - b.start);
  if (minLen <= 0) return false;
  return overlapLen / minLen >= 0.8;
}

export interface DeterministicScoringOutput {
  verifiedFindings: VerifiedFinding[];
  risk: RiskAssessment;
  recommendedFallbackActions: string[];
}

export function calculateDeterministicRisk(params: {
  sourceText: string;
  groundedFindings: GroundedFinding[];
  observedCount: number;
  legitimateSignalsCount: number;
  language: Language;
}): DeterministicScoringOutput {
  const candidates = params.groundedFindings
    .map((finding) => {
      const rule = INDICATOR_RULES[finding.indicatorType];
      const severityMultiplier = SEVERITY_MULTIPLIERS[finding.severity];
      const rawPoints = round1(rule.baseWeight * severityMultiplier);
      return { finding, rule, severityMultiplier, rawPoints };
    })
    // Highest raw contribution first ensures primary indicator gets full weight
    .sort((a, b) => {
      if (b.rawPoints !== a.rawPoints) return b.rawPoints - a.rawPoints;
      if (a.finding.span.start !== b.finding.span.start) {
        return a.finding.span.start - b.finding.span.start;
      }
      return a.finding.indicatorType.localeCompare(b.finding.indicatorType);
    });

  const familyTotals: Partial<Record<DeductionFamily, number>> = {};
  const familyCounts: Partial<Record<DeductionFamily, number>> = {};
  const seenSpans: Array<{ start: number; end: number; family: DeductionFamily }> = [];

  const breakdown: ScoreBreakdownItem[] = [];
  const verifiedFindings: VerifiedFinding[] = [];
  let rawSum = 0;
  let cappedSum = 0;

  for (let i = 0; i < candidates.length; i += 1) {
    const { finding, rule, severityMultiplier, rawPoints } = candidates[i];
    const family = rule.family;
    const prevFamilyCount = familyCounts[family] ?? 0;
    const prevFamilyTotal = familyTotals[family] ?? 0;
    const cap = FAMILY_CAPS[family];

    rawSum = round1(rawSum + rawPoints);

    const sameQuoteDifferentFamily = seenSpans.some(
      (s) => s.family !== family && spansOverlapStrongly(s, finding.span)
    );

    let factor = 1.0;
    const notes: string[] = [];

    if (prevFamilyCount > 0) {
      factor *= SECONDARY_FAMILY_FACTOR;
      notes.push(`secondary in ${family} (${Math.round(SECONDARY_FAMILY_FACTOR * 100)}%)`);
    } else if (sameQuoteDifferentFamily) {
      factor *= CROSS_FAMILY_SAME_QUOTE_FACTOR;
      notes.push(`shared excerpt across families (${Math.round(CROSS_FAMILY_SAME_QUOTE_FACTOR * 100)}%)`);
    } else {
      notes.push('primary (100%)');
    }

    let candidatePoints = round1(rawPoints * factor);
    const remainingCap = round1(Math.max(0, cap - prevFamilyTotal));
    let appliedPoints = candidatePoints;

    if (candidatePoints > remainingCap) {
      appliedPoints = remainingCap;
      notes.push(`capped by ${family} limit (${cap})`);
    }

    familyCounts[family] = prevFamilyCount + 1;
    familyTotals[family] = round1(prevFamilyTotal + appliedPoints);
    cappedSum = round1(cappedSum + appliedPoints);
    seenSpans.push({ start: finding.span.start, end: finding.span.end, family });

    const id = `F-${String(i + 1).padStart(2, '0')}`;
    const note = notes.join(' · ');

    breakdown.push({
      findingId: id,
      title: finding.title,
      indicatorType: finding.indicatorType,
      family,
      severity: finding.severity,
      baseWeight: rule.baseWeight,
      severityMultiplier,
      rawPoints,
      appliedPoints,
      note,
    });

    verifiedFindings.push({
      id,
      title: finding.title,
      indicatorType: finding.indicatorType,
      family,
      severity: finding.severity,
      excerpt: finding.excerpt,
      span: finding.span,
      explanation: finding.explanation,
      whyItMatters: finding.whyItMatters,
      recommendedAction: finding.recommendedAction,
      baseWeight: rule.baseWeight,
      severityMultiplier,
      appliedPoints,
      deduplicationNote: note,
    });
  }

  const finalScore = Math.min(100, Math.max(0, Math.round(cappedSum)));
  const wordCount = countWords(params.sourceText);

  // Brief/sparse text with zero verified findings & zero legitimate signals -> insufficient_evidence
  // Concise phishing messages WITH verified findings are never suppressed.
  const insufficientEvidence =
    verifiedFindings.length === 0 &&
    params.legitimateSignalsCount === 0 &&
    (wordCount < 14 || params.observedCount === 0);

  const level: RiskLevel = insufficientEvidence
    ? 'insufficient_evidence'
    : mapScoreToRiskLevel(finalScore);

  const risk: RiskAssessment = {
    methodologyVersion: METHODOLOGY_VERSION,
    score: insufficientEvidence ? 0 : finalScore,
    level,
    reason: RISK_LEVEL_REASONS[params.language][level],
    disclaimer: RISK_DISCLAIMERS[params.language],
    isHeuristicAssessment: true,
    insufficientEvidence,
    missingInformationPenalty: 0,
    rawSum,
    cappedSum: round1(cappedSum),
    familyTotals,
    breakdown,
  };

  return {
    verifiedFindings,
    risk,
    recommendedFallbackActions: RISK_FALLBACK_RECOMMENDATIONS[params.language][level],
  };
}
