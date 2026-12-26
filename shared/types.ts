import { z } from 'zod';

export const LanguageSchema = z.enum(['en', 'bn', 'ur']);
export type Language = z.infer<typeof LanguageSchema>;

export const ContentCategorySchema = z.enum([
  'scholarship',
  'internship_job',
  'email_sms',
  'social_messaging',
  'general',
]);
export type ContentCategory = z.infer<typeof ContentCategorySchema>;

export const SeveritySchema = z.enum(['low', 'medium', 'high', 'critical']);
export type Severity = z.infer<typeof SeveritySchema>;

export const RiskLevelSchema = z.enum([
  'insufficient_evidence',
  'low',
  'medium',
  'high',
  'critical',
]);
export type RiskLevel = z.infer<typeof RiskLevelSchema>;

export const IndicatorTypeSchema = z.enum([
  'credential_theft',
  'advance_fee_request',
  'unusual_payment_method',
  'sensitive_info_request',
  'impersonation',
  'deceptive_link',
  'unrealistic_promise',
  'artificial_urgency',
  'suspicious_contact_channel',
  'unsolicited_offer_anomaly',
  'language_manipulation',
]);
export type IndicatorType = z.infer<typeof IndicatorTypeSchema>;

export const DeductionFamilySchema = z.enum([
  'credential_harvest',
  'financial_extraction',
  'identity_deception',
  'deceptive_link',
  'urgency_pressure',
  'channel_anomaly',
  'offer_anomaly',
]);
export type DeductionFamily = z.infer<typeof DeductionFamilySchema>;

export const ObservedEvidenceCategorySchema = z.enum([
  'payment_demand',
  'link_or_domain',
  'contact_detail',
  'deadline_or_pressure',
  'personal_data_request',
  'credential_request',
  'claim_or_offer',
  'sender_identity',
  'other',
]);
export type ObservedEvidenceCategory = z.infer<typeof ObservedEvidenceCategorySchema>;

export const RawObservedEvidenceSchema = z
  .object({
    category: ObservedEvidenceCategorySchema,
    excerpt: z.string().trim().min(3).max(400),
    fact: z.string().trim().min(5).max(400),
  })
  .strict();
export type RawObservedEvidence = z.infer<typeof RawObservedEvidenceSchema>;

export const RawFindingSchema = z
  .object({
    title: z.string().trim().min(3).max(120),
    indicatorType: IndicatorTypeSchema,
    severity: SeveritySchema,
    excerpt: z.string().trim().min(3).max(400),
    explanation: z.string().trim().min(8).max(700),
    whyItMatters: z.string().trim().min(8).max(500),
    recommendedAction: z.string().trim().min(5).max(400),
  })
  .strict();
export type RawFinding = z.infer<typeof RawFindingSchema>;

export const RawUnverifiedClaimSchema = z
  .object({
    claim: z.string().trim().min(5).max(400),
    reason: z.string().trim().min(5).max(400),
    excerpt: z.string().trim().min(3).max(400).optional(),
  })
  .strict();
export type RawUnverifiedClaim = z.infer<typeof RawUnverifiedClaimSchema>;

export const GeminiExtractionSchema = z
  .object({
    summary: z.string().trim().min(10).max(900),
    observedEvidence: z.array(RawObservedEvidenceSchema).max(20),
    findings: z.array(RawFindingSchema).max(18),
    unverifiedClaims: z.array(RawUnverifiedClaimSchema).max(12),
    missingInformation: z.array(z.string().trim().min(4).max(300)).max(12),
    legitimateSignals: z.array(z.string().trim().min(4).max(300)).max(12),
    recommendedActions: z.array(z.string().trim().min(5).max(350)).max(12),
    analysisLimitations: z.array(z.string().trim().min(5).max(350)).max(10),
    promptInjectionDetected: z.boolean().optional(),
    promptInjectionExcerpt: z.string().trim().min(3).max(400).optional(),
  })
  .strict();
export type GeminiExtraction = z.infer<typeof GeminiExtractionSchema>;

export interface EvidenceSpan {
  start: number;
  end: number;
  matchedText: string;
}

export interface ObservedEvidenceItem {
  id: string;
  category: ObservedEvidenceCategory;
  excerpt: string;
  fact: string;
  span: EvidenceSpan;
}

export interface VerifiedFinding {
  id: string;
  title: string;
  indicatorType: IndicatorType;
  family: DeductionFamily;
  severity: Severity;
  excerpt: string;
  span: EvidenceSpan;
  explanation: string;
  whyItMatters: string;
  recommendedAction: string;
  baseWeight: number;
  severityMultiplier: number;
  appliedPoints: number;
  deduplicationNote: string;
}

export interface UnverifiedClaimItem {
  claim: string;
  reason: string;
  excerpt?: string;
}

export interface ScoreBreakdownItem {
  findingId: string;
  title: string;
  indicatorType: IndicatorType;
  family: DeductionFamily;
  severity: Severity;
  baseWeight: number;
  severityMultiplier: number;
  rawPoints: number;
  appliedPoints: number;
  note: string;
}

export interface RiskAssessment {
  methodologyVersion: string;
  score: number;
  level: RiskLevel;
  reason: string;
  disclaimer: string;
  isHeuristicAssessment: true;
  insufficientEvidence: boolean;
  missingInformationPenalty: 0;
  rawSum: number;
  cappedSum: number;
  familyTotals: Partial<Record<DeductionFamily, number>>;
  breakdown: ScoreBreakdownItem[];
}

export interface RejectedEvidenceEntry {
  source: 'observed_evidence' | 'finding' | 'prompt_injection';
  reason: 'placeholder' | 'not_found_in_source' | 'too_short' | 'duplicate';
  excerptPreview: string;
}

export interface ValidationAudit {
  jsonValid: boolean;
  schemaValid: boolean;
  observedSubmitted: number;
  observedAccepted: number;
  findingsSubmitted: number;
  findingsAccepted: number;
  discardedQuotes: number;
  deduplicatedFindings: number;
  invisibleCharsStripped: number;
  heuristicInjectionSignals: string[];
  modelInjectionFlagged: boolean;
  detectedScript: DetectedScript;
  rejectedEntries: RejectedEvidenceEntry[];
}

export type DetectedScript = 'latin' | 'bengali' | 'arabic_urdu' | 'mixed' | 'other';

export interface AnalyzeRequest {
  text: string;
  category: ContentCategory;
  language: Language;
}

export const AnalyzeRequestSchema = z.object({
  text: z.string().trim().min(10).max(12000),
  category: ContentCategorySchema.default('general'),
  language: LanguageSchema.default('en'),
});

export interface AnalyzeUrlRequest {
  url: string;
  language?: Language;
}

export const AnalyzeUrlRequestSchema = z.object({
  url: z.string().trim().min(1).max(2048),
  language: LanguageSchema.default('en'),
});

export type UrlCheckStatus = 'pass' | 'info' | 'warn' | 'fail';

export type UrlIndicatorCategory =
  | 'transport'
  | 'authority'
  | 'ip_host'
  | 'structure'
  | 'encoding'
  | 'impersonation'
  | 'path_query'
  | 'reputation_limit';

export type SsrfTargetClass =
  | 'none'
  | 'localhost'
  | 'loopback'
  | 'private_rfc1918'
  | 'link_local_metadata'
  | 'cgnat_shared'
  | 'reserved_or_multicast'
  | 'ipv6_private_or_local';

export interface UrlComponents {
  protocol: string;
  assumedProtocol: boolean;
  username: string;
  passwordPresent: boolean;
  hostname: string;
  port: string;
  subdomain: string;
  registeredDomain: string;
  tld: string;
  pathname: string;
  search: string;
  hash: string;
}

export interface UrlMetrics {
  totalLength: number;
  hostnameLength: number;
  subdomainDepth: number;
  pathDepth: number;
  queryParamCount: number;
  hyphenCount: number;
  digitCountInHost: number;
  percentEncodedCount: number;
  doubleEncodedCount: number;
  hostnameEntropy: number;
  hasTrailingDot: boolean;
  isIpLiteral: boolean;
  isAlternativeIpNotation: boolean;
  isPunycode: boolean;
  isMixedScript: boolean;
}

export interface UrlObservation {
  label: string;
  value: string;
  detail: string;
  status: UrlCheckStatus;
}

export interface UrlIndicator {
  id: string;
  title: string;
  category: UrlIndicatorCategory;
  severity: Severity;
  evidence: string;
  explanation: string;
  recommendedAction: string;
  baseWeight: number;
  severityMultiplier: number;
  appliedPoints: number;
  deduplicationNote: string;
}

export interface UrlSyntaxCheck {
  id: string;
  label: string;
  status: UrlCheckStatus;
  detail: string;
}

export interface UrlAnalysisResult {
  submittedUrl: string;
  validSyntax: boolean;
  errorCode?: string;
  errorMessage?: string;
  methodologyVersion: string;
  analyzedAt: string;
  staticOnly: true;
  liveReputationChecked: false;
  ssrfTargetClass: SsrfTargetClass;
  ssrfBlockedReason?: string;
  reputationNotice: string;
  heuristicDisclaimer: string;
  riskScore: number;
  riskLevel: RiskLevel;
  riskReason: string;
  components: UrlComponents;
  metrics: UrlMetrics;
  observations: UrlObservation[];
  indicators: UrlIndicator[];
  checks: UrlSyntaxCheck[];
  recommendedActions: string[];
  limitations: string[];
  rawSum: number;
  cappedSum: number;
}

export interface EmbeddedUrlSummary {
  url: string;
  hostname: string;
  validSyntax: boolean;
  riskScore: number;
  riskLevel: RiskLevel;
  indicatorCount: number;
  ssrfTargetClass: SsrfTargetClass;
}

export interface AnalysisResult {
  id: string;
  analyzedAt: string;
  model: string;
  category: ContentCategory;
  language: Language;
  originalText: string;
  summary: string;
  observedEvidence: ObservedEvidenceItem[];
  findings: VerifiedFinding[];
  unverifiedClaims: UnverifiedClaimItem[];
  missingInformation: string[];
  legitimateSignals: string[];
  recommendedActions: string[];
  analysisLimitations: string[];
  risk: RiskAssessment;
  validationAudit: ValidationAudit;
  promptInjectionWarning?: string;
  embeddedUrls: EmbeddedUrlSummary[];
}
