import type { ContentCategory, IndicatorType, Language, RiskLevel, Severity } from '../../shared/types.ts';

export interface Translations {
  metaTitle: string;
  brandName: string;
  tagline: string;
  nav: {
    home: string;
    analyze: string;
    results: string;
    urlCheck: string;
    safety: string;
    about: string;
    menuOpen: string;
    menuClose: string;
  };
  categories: Record<ContentCategory, string>;
  riskLevels: Record<RiskLevel, string>;
  severities: Record<Severity, string>;
  hero: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    ctaAnalyze: string;
    ctaUrl: string;
    pipelineHeading: string;
    pipelineSub: string;
    pipelineSteps: Array<{ title: string; detail: string }>;
    pillarsHeading: string;
    pillars: Array<{ title: string; body: string }>;
    demoHeading: string;
    demoSubtitle: string;
    fictionalBadge: string;
    legitimateBadge: string;
    loadDemo: string;
  };
  workspace: {
    heading: string;
    subtitle: string;
    categoryLabel: string;
    textLabel: string;
    placeholder: string;
    languageLabel: string;
    quotePreserveHint: string;
    analyzeButton: string;
    analyzingButton: string;
    clearButton: string;
    charLimitExceeded: string;
    minCharError: string;
    privacyNote: string;
    demosHeading: string;
    demosNote: string;
    loadDemo: string;
    scanningSteps: string[];
    retry: string;
    networkError: string;
    apiUnavailable: string;
    serverOffline: string;
  };
  results: {
    emptyTitle: string;
    emptyBody: string;
    emptyCta: string;
    newAnalysis: string;
    copyReport: string;
    copied: string;
    printReport: string;
    downloadPdf: string;
    downloadingPdf: string;
    copyQuote: string;
    reportId: string;
    category: string;
    modelLabel: string;
    scoreLabel: string;
    heuristicNote: string;
    tocSummary: string;
    tocHighlights: string;
    tocEvidence: string;
    tocIndicators: string;
    tocUnverified: string;
    tocMissing: string;
    tocActions: string;
    injectionBannerTitle: string;
    scoreBreakdownToggle: string;
    colFinding: string;
    colFamily: string;
    colBase: string;
    colMult: string;
    colApplied: string;
    colRule: string;
    rawSum: string;
    cappedSum: string;
    missingPenalty: string;
    discardedQuotesNote: string;
    auditTitle: string;
    auditFacts: string;
    auditFindings: string;
    auditRejected: string;
    auditScript: string;
    highlightHeading: string;
    highlightHint: string;
    embeddedUrlsHeading: string;
    inspectUrlBtn: string;
    observedHeading: string;
    observedEmpty: string;
    findingsHeading: string;
    findingsEmpty: string;
    supportingQuote: string;
    explanation: string;
    whyItMatters: string;
    recommendedAction: string;
    unverifiedHeading: string;
    unverifiedEmpty: string;
    missingHeading: string;
    missingEmpty: string;
    legitimateHeading: string;
    actionsHeading: string;
    limitationsHeading: string;
    exportedReportTitle: string;
  };
  urlIntel: {
    heading: string;
    subtitle: string;
    inputLabel: string;
    placeholder: string;
    analyzeBtn: string;
    analyzingBtn: string;
    clearBtn: string;
    samplesLabel: string;
    emptyTitle: string;
    emptyBody: string;
    staticBadge: string;
    reputationUnavailable: string;
    submittedUrlLabel: string;
    syntaxScoreLabel: string;
    anatomyHeading: string;
    protocolLabel: string;
    assumedLabel: string;
    subdomainLabel: string;
    domainLabel: string;
    tldLabel: string;
    portLabel: string;
    pathLabel: string;
    queryLabel: string;
    lengthMetric: string;
    entropyMetric: string;
    subDepthMetric: string;
    encodedMetric: string;
    ssrfHeading: string;
    scoreBreakdownToggle: string;
    observationsHeading: string;
    indicatorsHeading: string;
    indicatorsEmpty: string;
    checksHeading: string;
    actionsHeading: string;
    limitationsHeading: string;
    copyReport: string;
    copied: string;
    sendToWorkspace: string;
    sampleLabels: {
      legit: string;
      lookalike: string;
      subdomain: string;
      userinfo: string;
      metadataIp: string;
      malformed: string;
    };
  };
  safety: {
    heading: string;
    subtitle: string;
    warningSignsTitle: string;
    checklistTitle: string;
    progressLabel: string;
    resetChecklist: string;
  };
  about: {
    heading: string;
    subtitle: string;
    missionTitle: string;
    missionBody: string;
    scoringTitle: string;
    scoringBody: string;
    colIndicator: string;
    colFamily: string;
    colWeight: string;
    colMeaning: string;
    multipliersNote: string;
    privacyTitle: string;
    privacyItems: string[];
    limitationsTitle: string;
    limitationsItems: string[];
    indicatorDescriptions: Record<IndicatorType, string>;
  };
  footer: {
    copyright: string;
    note: string;
  };
}

const en: Translations = {
  metaTitle: 'RedFlag AI — Think Before You Trust',
  brandName: 'RedFlag AI',
  tagline: 'Think Before You Trust.',
  nav: {
    home: 'Home',
    analyze: 'Analyze',
    results: 'Report',
    urlCheck: 'URL Check',
    safety: 'Safety Center',
    about: 'About',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
  categories: {
    scholarship: 'Scholarship & Education',
    internship_job: 'Internship & Job Offers',
    email_sms: 'Email & SMS',
    social_messaging: 'Social & Messaging',
    general: 'General Content',
  },
  riskLevels: {
    insufficient_evidence: 'Insufficient Evidence',
    low: 'Low Risk',
    medium: 'Medium Risk',
    high: 'High Risk',
    critical: 'Critical Risk',
  },
  severities: {
    low: 'Low',
    medium: 'Medium',
    high: 'High',
    critical: 'Critical',
  },
  hero: {
    eyebrow: 'Digital Trust & Threat Intelligence',
    titleStart: 'Evidence before conclusions.',
    titleAccent: 'Think before you trust.',
    subtitle:
      'Analyze suspicious scholarships, internships, emails, messages, and URLs with verbatim quote grounding, deterministic risk scoring, and clear explanations in English, Bengali, and Urdu.',
    ctaAnalyze: 'Analyze a Message',
    ctaUrl: 'Inspect a URL',
    pipelineHeading: 'How RedFlag AI Evaluates Content',
    pipelineSub: 'Four auditable stages separate raw facts from AI interpretation and final scoring.',
    pipelineSteps: [
      {
        title: '01. Sanitize & Isolate',
        detail: 'Strips dangerous control characters and wraps untrusted text inside randomized boundaries to resist prompt injection.',
      },
      {
        title: '02. Structured Extraction',
        detail: 'Gemini extracts verbatim observations, suspicious indicators, unverified claims, and missing context without inventing scores.',
      },
      {
        title: '03. Verbatim Grounding',
        detail: 'A strict validator rejects malformed JSON, drops ungrounded quotes, and maps verified spans to exact text offsets.',
      },
      {
        title: '04. Deterministic Score',
        detail: 'Documented indicator weights, family caps, and deduplication rules compute a reproducible 0–100 heuristic score.',
      },
    ],
    pillarsHeading: 'Built for Transparency',
    pillars: [
      {
        title: 'Quoted Evidence Only',
        body: 'Every warning must point to an exact excerpt copied from your submitted text. Unsupported claims are discarded before display.',
      },
      {
        title: 'Deterministic Scoring Rules',
        body: 'The AI never picks the final score. Transparent weights and anti-double-counting caps calculate every rating consistently.',
      },
      {
        title: 'Static, SSRF-Safe URL Checks',
        body: 'URL inspection parses structure, homographs, encoding, and IP tricks offline without visiting or executing suspicious links.',
      },
      {
        title: 'No Local Persistence',
        body: 'No account or app database is used. Submitted text is sent to Google Gemini for analysis and is not persisted by RedFlag AI.',
      },
    ],
    demoHeading: 'Try Fictional Demonstration Cases',
    demoSubtitle: 'Load a suspicious or legitimate sample into the workspace and run the live AI analysis pipeline — no hardcoded results.',
    fictionalBadge: 'Fictional Sample',
    legitimateBadge: 'Fictional Legitimate Sample',
    loadDemo: 'Load in Workspace',
  },
  workspace: {
    heading: 'Message Analysis Workspace',
    subtitle: 'Paste a suspicious message, pick its category and explanation language, and review evidence-backed findings.',
    categoryLabel: 'Content Category',
    textLabel: 'Suspicious Content',
    placeholder: 'Paste the full email, SMS, WhatsApp message, scholarship announcement, or job offer here...',
    languageLabel: 'Explanation Language',
    quotePreserveHint: 'Supporting quotes stay verbatim in their original language.',
    analyzeButton: 'Run Analysis',
    analyzingButton: 'Analyzing...',
    clearButton: 'Clear',
    charLimitExceeded: 'Input exceeds the 12,000 character maximum. Trim the message before submitting.',
    minCharError: 'Please enter at least 10 characters so the engine has content to inspect.',
    privacyNote: 'Do not paste real passwords, full card numbers, or private ID photos. Submitted text is sent to Google Gemini for analysis; RedFlag AI does not save submissions in its own database.',
    demosHeading: 'Fictional Cases',
    demosNote: 'Each example runs live through the server-side Gemini pipeline.',
    loadDemo: 'Load Case',
    scanningSteps: [
      'Sanitizing input and isolating untrusted boundaries',
      'Extracting structured indicators with Gemini',
      'Verifying exact verbatim quotes against source text',
      'Calculating deterministic risk score and checking URLs',
    ],
    retry: 'Try Again',
    networkError: 'Unable to reach the analysis server. Confirm the backend is running and try again.',
    apiUnavailable: 'The AI analysis key is not configured on the server. URL Check remains fully available.',
    serverOffline: 'Server unreachable',
  },
  results: {
    emptyTitle: 'No analysis report yet',
    emptyBody: 'Submit a message in the Analysis Workspace (or load a fictional demonstration case) to view an evidence-backed report here.',
    emptyCta: 'Go to Analysis Workspace',
    newAnalysis: 'New Analysis',
    copyReport: 'Copy Report',
    copied: 'Copied',
    printReport: 'Print Report',
    downloadPdf: 'Download PDF Report',
    downloadingPdf: 'Generating PDF...',
    copyQuote: 'Copy quote',
    reportId: 'Report ID',
    category: 'Category',
    modelLabel: 'Model',
    scoreLabel: 'Heuristic Risk Score',
    heuristicNote: 'Heuristic assessment only — not a statistical probability of fraud.',
    tocSummary: 'Summary',
    tocHighlights: 'Source Highlights',
    tocEvidence: 'Observed Evidence',
    tocIndicators: 'Indicators',
    tocUnverified: 'Unverified Claims',
    tocMissing: 'Missing Info',
    tocActions: 'Actions',
    injectionBannerTitle: 'Security Notice: Prompt-Injection Attempt Isolated',
    scoreBreakdownToggle: 'View Deterministic Score Breakdown',
    colFinding: 'Indicator',
    colFamily: 'Family',
    colBase: 'Base',
    colMult: 'Mult.',
    colApplied: 'Applied',
    colRule: 'Deduplication Rule',
    rawSum: 'Raw sum',
    cappedSum: 'After caps & deduplication',
    missingPenalty: 'Missing information penalty',
    discardedQuotesNote: 'ungrounded excerpt(s) were rejected by the validator and excluded from scoring.',
    auditTitle: 'Quote-Grounding Audit',
    auditFacts: 'Quote-matched excerpts',
    auditFindings: 'Quote-grounded indicators',
    auditRejected: 'Rejected quotes',
    auditScript: 'Detected script',
    highlightHeading: 'Highlighted Source Text',
    highlightHint: 'Select a highlighted phrase to jump directly to its corresponding finding card.',
    embeddedUrlsHeading: 'Embedded URLs (Static Check)',
    inspectUrlBtn: 'Inspect URL',
    observedHeading: 'Observed Evidence',
    observedEmpty: 'No objective excerpts were extracted.',
    findingsHeading: 'Suspicious Indicators',
    findingsEmpty: 'No quote-grounded suspicious indicators were extracted from this submission. Still verify important claims independently.',
    supportingQuote: 'Verbatim Excerpt',
    explanation: 'Explanation',
    whyItMatters: 'Why It Matters',
    recommendedAction: 'Recommended Action',
    unverifiedHeading: 'Unverified Claims',
    unverifiedEmpty: 'No separate unverified claims were flagged.',
    missingHeading: 'Missing Information',
    missingEmpty: 'No major missing context noted. Missing information never increases the risk score.',
    legitimateHeading: 'Legitimate or Neutral Signals',
    actionsHeading: 'Recommended Next Steps',
    limitationsHeading: 'Analysis Limitations',
    exportedReportTitle: 'RedFlag AI — Analysis Report',
  },
  urlIntel: {
    heading: 'URL Intelligence',
    subtitle: 'Inspect URL syntax, hostnames, subdomains, IP encodings, lookalike patterns, and query tricks statically — without ever visiting the link.',
    inputLabel: 'URL to Inspect',
    placeholder: 'https://example.edu/scholarships',
    analyzeBtn: 'Inspect URL',
    analyzingBtn: 'Inspecting...',
    clearBtn: 'Clear',
    samplesLabel: 'Quick Test Examples',
    emptyTitle: 'Ready for static URL inspection',
    emptyBody: 'Enter any HTTP or HTTPS link above to inspect its structure, domain anatomy, and potential deception cues safely offline.',
    staticBadge: 'Static Analysis Only · No Outbound Fetch',
    reputationUnavailable: 'Live Reputation Verification Unavailable',
    submittedUrlLabel: 'Submitted URL (Inert Plain Text — Never Linked)',
    syntaxScoreLabel: 'Static Syntax Score',
    anatomyHeading: 'Parsed URL Anatomy',
    protocolLabel: 'Protocol',
    assumedLabel: 'assumed',
    subdomainLabel: 'Subdomain',
    domainLabel: 'Registered Domain',
    tldLabel: 'TLD',
    portLabel: 'Port',
    pathLabel: 'Path',
    queryLabel: 'Query String',
    lengthMetric: 'Total Length',
    entropyMetric: 'Host Entropy',
    subDepthMetric: 'Subdomain Depth',
    encodedMetric: 'Encoded Tokens',
    ssrfHeading: 'Internal / SSRF Safety Classification',
    scoreBreakdownToggle: 'View Heuristic URL Score Breakdown',
    observationsHeading: 'Domain & Structure Observations',
    indicatorsHeading: 'Detected Structural Indicators',
    indicatorsEmpty: 'No structural deception indicators were triggered. Live domain reputation remains unverified.',
    checksHeading: 'Syntax Hygiene Checklist',
    actionsHeading: 'Recommended Actions',
    limitationsHeading: 'Verification Limitations',
    copyReport: 'Copy URL Report',
    copied: 'Copied',
    sendToWorkspace: 'Analyze in Message Workspace',
    sampleLabels: {
      legit: 'Official HTTPS',
      lookalike: 'Leetspeak Lookalike',
      subdomain: 'Subdomain Spoof',
      userinfo: 'Userinfo "@" Trick',
      metadataIp: 'Metadata IP (SSRF)',
      malformed: 'Disallowed Scheme',
    },
  },
  safety: {
    heading: 'Safety Center',
    subtitle: 'Practical scam literacy and interactive verification checklists to protect yourself before clicking, replying, or paying.',
    warningSignsTitle: 'Common Warning Signs',
    checklistTitle: 'Verification Checklist',
    progressLabel: 'Completed',
    resetChecklist: 'Reset checklist',
  },
  about: {
    heading: 'About RedFlag AI',
    subtitle: 'An explainable, multilingual digital trust tool built on one principle: Evidence Before Conclusions.',
    missionTitle: 'Why Evidence-First Matters',
    missionBody:
      'Students, job seekers, and everyday internet users face increasingly polished scholarship scams, fake internship offers, and phishing messages. Generic chatbots often give confident verdicts without proof. RedFlag AI separates raw observations from interpretations, verifies every quote against your exact text, and calculates risk through documented rules.',
    scoringTitle: 'Transparent Risk Scoring Weights (v1.1)',
    scoringBody:
      'Gemini extracts candidate indicators and quotes, but never picks the final score. Deterministic server rules apply the weights below to model-extracted, quote-grounded findings, multiply by severity, discount repeated indicators inside the same family (35%), enforce family caps, and apply a 0-point penalty for missing information. Matching a quote confirms it appears in the text—not that an AI interpretation is factually verified.',
    colIndicator: 'Indicator Type',
    colFamily: 'Deduplication Family',
    colWeight: 'Base Weight',
    colMeaning: 'What Triggers It',
    multipliersNote: 'Severity multipliers: Low 0.6× · Medium 1.0× · High 1.25× · Critical 1.4×. Bands: Low (0–24), Medium (25–49), High (50–74), Critical (75–100).',
    privacyTitle: 'Privacy & Security Design',
    privacyItems: [
      'API credentials stay exclusively on the server and are never sent to the browser.',
      'Submitted text is transmitted to the Google Gemini API for analysis. RedFlag AI does not control external provider data retention or logging policies—review Google Gemini API terms before pasting sensitive data.',
      'RedFlag AI uses no database, user accounts, or submission history storage of its own, and does not log submitted text in application logs.',
      'Untrusted submissions are wrapped in random cryptographic delimiters to help defend against prompt injection.',
      'Submitted URLs are never fetched, resolved via DNS, or executed by the backend.',
      'Dangerous schemes (such as javascript:, data:, file:) and private/metadata IP ranges are flagged and blocked.',
      'All endpoints validate payloads strictly with Zod and apply configurable trust-proxy handling, per-IP/global rate limits, and analysis concurrency caps.',
    ],
    limitationsTitle: 'Known Limitations',
    limitationsItems: [
      'Heuristic risk scores are calculated from model-extracted, quote-grounded findings and are NOT statistically calibrated probabilities of fraud.',
      'Verbatim quote matching confirms an excerpt appears in the submitted text—it does NOT independently verify factual truth or prove an AI interpretation is correct.',
      'Live domain reputation checks, WHOIS records, TLS certificate inspection, and blocklist lookups are not performed.',
      'A compromised legitimate website or an authentic-looking message with no obvious text cues can still appear Low Risk.',
      'Always confirm high-stakes payments, scholarships, and job offers through an independent official source.',
    ],
    indicatorDescriptions: {
      credential_theft: 'Requests passwords, PINs, OTP codes, or fake account logins.',
      advance_fee_request: 'Demands suspicious upfront release, seat-lock, visa, or kit fees (especially via personal channels or pressure)—not standard published application fees on official portals.',
      unusual_payment_method: 'Instructs payment via crypto, gift cards, wire transfer, or personal wallets.',
      sensitive_info_request: 'Requests passport scans, NID/CNIC, bank details, or tax IDs prematurely.',
      deceptive_link: 'Uses lookalike spellings, shorteners, raw IP hosts, or obfuscated redirects.',
      impersonation: 'Claims official authority inconsistent with sender domain or channels.',
      artificial_urgency: 'Creates countdown pressure, suspension threats, or fear-driven deadlines.',
      unrealistic_promise: 'Promises guaranteed selection or extreme pay with minimal effort.',
      suspicious_contact_channel: 'Moves official processes to free webmail or personal messaging apps.',
      unsolicited_offer_anomaly: 'Unexpected reward or selection notice without a clear application history.',
      language_manipulation: 'Secrecy demands or coercive framing (never grammar, accent, or non-English script).',
    },
  },
  footer: {
    copyright: 'RedFlag AI — Think Before You Trust.',
    note: 'Assistive heuristic analysis only. Verify critical communications through official channels.',
  },
};

const bn: Translations = {
  metaTitle: 'RedFlag AI — বিশ্বাস করার আগে ভাবুন',
  brandName: 'RedFlag AI',
  tagline: 'বিশ্বাস করার আগে ভাবুন।',
  nav: {
    home: 'হোম',
    analyze: 'বিশ্লেষণ',
    results: 'রিপোর্ট',
    urlCheck: 'URL যাচাই',
    safety: 'সুরক্ষা কেন্দ্র',
    about: 'সম্পর্কে',
    menuOpen: 'মেনু খুলুন',
    menuClose: 'মেনু বন্ধ করুন',
  },
  categories: {
    scholarship: 'স্কলারশিপ ও শিক্ষা',
    internship_job: 'ইন্টার্নশিপ ও চাকরি',
    email_sms: 'ইমেইল ও SMS',
    social_messaging: 'সোশ্যাল ও মেসেজিং',
    general: 'সাধারণ বার্তা',
  },
  riskLevels: {
    insufficient_evidence: 'অপর্যাপ্ত প্রমাণ',
    low: 'কম ঝুঁকি',
    medium: 'মাঝারি ঝুঁকি',
    high: 'উচ্চ ঝুঁকি',
    critical: 'অত্যন্ত গুরুতর ঝুঁকি',
  },
  severities: {
    low: 'কম',
    medium: 'মাঝারি',
    high: 'উচ্চ',
    critical: 'গুরুতর',
  },
  hero: {
    eyebrow: 'ডিজিটাল ট্রাস্ট ও থ্রেট ইন্টেলিজেন্স',
    titleStart: 'সিদ্ধান্তের আগে প্রমাণ।',
    titleAccent: 'বিশ্বাস করার আগে ভাবুন।',
    subtitle:
      'সন্দেহজনক স্কলারশিপ, ইন্টার্নশিপ, ইমেইল, মেসেজ ও URL বিশ্লেষণ করুন মূল উদ্ধৃতি, নির্ধারিত ঝুঁকি স্কোর এবং বাংলা, ইংরেজি ও উর্দু ব্যাখ্যাসহ।',
    ctaAnalyze: 'বার্তা বিশ্লেষণ করুন',
    ctaUrl: 'URL পরীক্ষা করুন',
    pipelineHeading: 'RedFlag AI কীভাবে কাজ করে',
    pipelineSub: 'চারটি স্বচ্ছ ধাপ সরাসরি তথ্যকে AI বিশ্লেষণ ও চূড়ান্ত স্কোর থেকে আলাদা রাখে।',
    pipelineSteps: [
      {
        title: '০১. স্যানিটাইজ ও বিচ্ছিন্নকরণ',
        detail: 'বিপজ্জনক কন্ট্রোল ক্যারেক্টার সরিয়ে এলোমেলো সীমানার ভেতরে লেখাটি আলাদা রাখে যাতে প্রম্পট ইনজেকশন কাজ না করে।',
      },
      {
        title: '০২. কাঠামোবদ্ধ তথ্য আহরণ',
        detail: 'Gemini মূল উদ্ধৃতি, সন্দেহজনক সূচক, অযাচাইকৃত দাবি এবং অনুপস্থিত তথ্য বের করে—কোনো স্কোর তৈরি করে না।',
      },
      {
        title: '০৩. মূল উদ্ধৃতি যাচাই',
        detail: 'ভ্যালিডেটর অবৈধ JSON বাতিল করে, কাল্পনিক উদ্ধৃতি বাদ দেয় এবং সঠিক অবস্থান চিহ্নিত করে।',
      },
      {
        title: '০৪. নির্ধারিত স্কোর গণনা',
        detail: 'নথিভুক্ত ওজন ও ডাবল-কাউন্টিং প্রতিরোধী নিয়ম ব্যবহার করে ০–১০০ হিউরিস্টিক স্কোর হিসাব করা হয়।',
      },
    ],
    pillarsHeading: 'স্বচ্ছতার জন্য নির্মিত',
    pillars: [
      {
        title: 'কেবল উদ্ধৃতিভিত্তিক প্রমাণ',
        body: 'প্রতিটি সতর্কবার্তায় আপনার লেখার হুবহু উদ্ধৃতি থাকতে হবে। প্রমাণবিহীন দাবি প্রদর্শনের আগেই বাদ দেওয়া হয়।',
      },
      {
        title: 'নির্ধারিত স্কোরিং নিয়ম',
        body: 'AI নিজে চূড়ান্ত স্কোর নির্ধারণ করে না। একই ইনপুটে প্রতিবার একই স্বচ্ছ স্কোর পাওয়া যায়।',
      },
      {
        title: 'স্ট্যাটিক, নিরাপদ URL পরীক্ষা',
        body: 'সার্ভার কখনোই সন্দেহজনক লিংক ভিজিট বা রান করে না; অফলাইনেই গঠন ও ছদ্মবেশ পরীক্ষা করে।',
      },
      {
        title: 'নিজস্ব ডেটাবেস নেই',
        body: 'কোনো অ্যাকাউন্ট বা অ্যাপ ডেটাবেস নেই। লেখাটি বিশ্লেষণের জন্য Google Gemini-তে পাঠানো হয়; RedFlag AI তা সংরক্ষণ করে না।',
      },
    ],
    demoHeading: 'কাল্পনিক উদাহরণ দিয়ে পরীক্ষা করুন',
    demoSubtitle: 'সন্দেহজনক বা বৈধ একটি উদাহরণ লোড করে সরাসরি লাইভ AI বিশ্লেষণ চালিয়ে দেখুন।',
    fictionalBadge: 'কাল্পনিক উদাহরণ',
    legitimateBadge: 'কাল্পনিক বৈধ উদাহরণ',
    loadDemo: 'ওয়ার্কস্পেসে লোড করুন',
  },
  workspace: {
    heading: 'বার্তা বিশ্লেষণ ওয়ার্কস্পেস',
    subtitle: 'সন্দেহজনক বার্তা পেস্ট করুন, ধরন ও ব্যাখ্যার ভাষা নির্বাচন করুন এবং প্রমাণভিত্তিক রিপোর্ট দেখুন।',
    categoryLabel: 'বার্তার ধরন',
    textLabel: 'সন্দেহজনক বার্তা',
    placeholder: 'সম্পূর্ণ ইমেইল, SMS, WhatsApp বার্তা, স্কলারশিপ বিজ্ঞপ্তি বা চাকরির অফার এখানে পেস্ট করুন...',
    languageLabel: 'ব্যাখ্যার ভাষা',
    quotePreserveHint: 'উদ্ধৃতিগুলো মূল ভাষাতেই অপরিবর্তিত থাকে।',
    analyzeButton: 'বিশ্লেষণ শুরু করুন',
    analyzingButton: 'বিশ্লেষণ চলছে...',
    clearButton: 'মুছে ফেলুন',
    charLimitExceeded: 'লেখাটি ১২,০০০ অক্ষরের সীমা ছাড়িয়ে গেছে। অনুগ্রহ করে সংক্ষিপ্ত করুন।',
    minCharError: 'বিশ্লেষণের জন্য অন্তত ১০টি অক্ষর লিখুন।',
    privacyNote: 'আসল পাসওয়ার্ড, কার্ড নম্বর বা পরিচয়পত্রের ছবি দেবেন না। বিশ্লেষণের জন্য লেখাটি Google Gemini-তে পাঠানো হয়; RedFlag AI নিজস্ব ডেটাবেসে এটি সংরক্ষণ করে না।',
    demosHeading: 'কাল্পনিক উদাহরণ',
    demosNote: 'প্রতিটি উদাহরণ সার্ভারের আসল Gemini পাইপলাইনে বিশ্লেষিত হয়।',
    loadDemo: 'লোড করুন',
    scanningSteps: [
      'ইনপুট পরিষ্কার ও বিচ্ছিন্ন করা হচ্ছে',
      'Gemini দিয়ে সূচক শনাক্ত করা হচ্ছে',
      'মূল লেখার সাথে উদ্ধৃতি যাচাই করা হচ্ছে',
      'নির্ধারিত ঝুঁকি স্কোর ও URL পরীক্ষা করা হচ্ছে',
    ],
    retry: 'আবার চেষ্টা করুন',
    networkError: 'সার্ভারের সাথে সংযোগ স্থাপন করা যায়নি। পুনরায় চেষ্টা করুন।',
    apiUnavailable: 'সার্ভারে AI API কী কনফিগার করা নেই। URL যাচাই টুলটি সচল আছে।',
    serverOffline: 'সার্ভার বিচ্ছিন্ন',
  },
  results: {
    emptyTitle: 'এখনো কোনো রিপোর্ট তৈরি হয়নি',
    emptyBody: 'প্রমাণভিত্তিক রিপোর্ট দেখতে ওয়ার্কস্পেসে একটি বার্তা জমা দিন বা কাল্পনিক উদাহরণ লোড করুন।',
    emptyCta: 'ওয়ার্কস্পেসে যান',
    newAnalysis: 'নতুন বিশ্লেষণ',
    copyReport: 'রিপোর্ট কপি করুন',
    copied: 'কপি হয়েছে',
    printReport: 'প্রিন্ট করুন',
    downloadPdf: 'PDF ডাউনলোড করুন',
    downloadingPdf: 'PDF তৈরি হচ্ছে...',
    copyQuote: 'উদ্ধৃতি কপি করুন',
    reportId: 'রিপোর্ট আইডি',
    category: 'ধরন',
    modelLabel: 'মডেল',
    scoreLabel: 'হিউরিস্টিক ঝুঁকি স্কোর',
    heuristicNote: 'এটি কেবল হিউরিস্টিক মূল্যায়ন—প্রতারণার পরিসংখ্যানগত সম্ভাবনা নয়।',
    tocSummary: 'সারাংশ',
    tocHighlights: 'হাইলাইটকৃত লেখা',
    tocEvidence: 'পর্যবেক্ষিত প্রমাণ',
    tocIndicators: 'ঝুঁকি সূচক',
    tocUnverified: 'অযাচাইকৃত দাবি',
    tocMissing: 'অনুপস্থিত তথ্য',
    tocActions: 'করণীয়',
    injectionBannerTitle: 'নিরাপত্তা সতর্কতা: প্রম্পট ইনজেকশন চেষ্টা আলাদা করা হয়েছে',
    scoreBreakdownToggle: 'নির্ধারিত স্কোরের হিসাব দেখুন',
    colFinding: 'সূচক',
    colFamily: 'বিভাগ',
    colBase: 'মূল ওজন',
    colMult: 'গুণক',
    colApplied: 'প্রযোজ্য',
    colRule: 'ডাবল-কাউন্টিং নিয়ম',
    rawSum: 'মোট কাঁচা যোগফল',
    cappedSum: 'সীমা ও ডুপ্লিকেট সমন্বয়ের পর',
    missingPenalty: 'তথ্য অনুপস্থিতির জরিমানা',
    discardedQuotesNote: 'টি প্রমাণবিহীন উদ্ধৃতি ভ্যালিডেটর বাতিল করেছে এবং স্কোর থেকে বাদ দিয়েছে।',
    auditTitle: 'উদ্ধৃতি-মিল অডিট',
    auditFacts: 'উদ্ধৃতি-সমর্থিত পর্যবেক্ষণ',
    auditFindings: 'উদ্ধৃতি-ভিত্তিক সূচক',
    auditRejected: 'বাতিলকৃত উদ্ধৃতি',
    auditScript: 'শনাক্তকৃত লিপি',
    highlightHeading: 'মূল লেখায় হাইলাইটকৃত অংশ',
    highlightHint: 'যেকোনো হাইলাইট করা অংশে ক্লিক করে সরাসরি তার কার্ডে যান।',
    embeddedUrlsHeading: 'বার্তায় থাকা URL (স্ট্যাটিক যাচাই)',
    inspectUrlBtn: 'URL পরীক্ষা করুন',
    observedHeading: 'পর্যবেক্ষিত প্রমাণ',
    observedEmpty: 'কোনো সরাসরি পর্যবেক্ষিত উদ্ধৃতি পাওয়া যায়নি।',
    findingsHeading: 'সন্দেহজনক সূচকসমূহ',
    findingsEmpty: 'এই লেখায় কোনো উদ্ধৃতি-ভিত্তিক সন্দেহজনক সূচক পাওয়া যায়নি। গুরুত্বপূর্ণ দাবি স্বাধীনভাবে যাচাই করুন।',
    supportingQuote: 'মূল উদ্ধৃতি',
    explanation: 'ব্যাখ্যা',
    whyItMatters: 'কেন এটি গুরুত্বপূর্ণ',
    recommendedAction: 'করণীয় পরামর্শ',
    unverifiedHeading: 'অযাচাইকৃত দাবি',
    unverifiedEmpty: 'আলাদা কোনো অযাচাইকৃত দাবি চিহ্নিত হয়নি।',
    missingHeading: 'অনুপস্থিত তথ্য',
    missingEmpty: 'উল্লেখযোগ্য তথ্য ঘাটতি নেই। তথ্যের অনুপস্থিতি কখনো ঝুঁকি বাড়ায় না।',
    legitimateHeading: 'বৈধ বা নিরপেক্ষ সংকেত',
    actionsHeading: 'পরবর্তী করণীয়',
    limitationsHeading: 'বিশ্লেষণের সীমাবদ্ধতা',
    exportedReportTitle: 'RedFlag AI — বিশ্লেষণ রিপোর্ট',
  },
  urlIntel: {
    heading: 'URL ইন্টেলিজেন্স',
    subtitle: 'লিংক ভিজিট না করেই অফলাইনে গঠন, ডোমেইন, সাবডোমেইন, IP এনকোডিং ও ছদ্মবেশী বানান পরীক্ষা করুন।',
    inputLabel: 'পরীক্ষার জন্য URL',
    placeholder: 'https://example.edu/scholarships',
    analyzeBtn: 'URL পরীক্ষা করুন',
    analyzingBtn: 'পরীক্ষা চলছে...',
    clearBtn: 'মুছে ফেলুন',
    samplesLabel: 'দ্রুত পরীক্ষার উদাহরণ',
    emptyTitle: 'স্ট্যাটিক URL পরীক্ষার জন্য প্রস্তুত',
    emptyBody: 'যেকোনো HTTP বা HTTPS লিংক দিন এবং নিরাপদে তার গঠন ও সম্ভাব্য বিভ্রান্তিকর লক্ষণ পরীক্ষা করুন।',
    staticBadge: 'কেবল স্ট্যাটিক বিশ্লেষণ · কোনো ভিজিট করা হয় না',
    reputationUnavailable: 'লাইভ ডোমেইন খ্যাতি যাচাই উপলব্ধ নয়',
    submittedUrlLabel: 'প্রদত্ত URL (সাধারণ লেখা — ক্লিকযোগ্য নয়)',
    syntaxScoreLabel: 'স্ট্যাটিক সিনট্যাক্স স্কোর',
    anatomyHeading: 'URL-এর বিশ্লেষিত গঠন',
    protocolLabel: 'প্রোটোকল',
    assumedLabel: 'ধরে নেওয়া',
    subdomainLabel: 'সাবডোমেইন',
    domainLabel: 'নিবন্ধিত ডোমেইন',
    tldLabel: 'TLD',
    portLabel: 'পোর্ট',
    pathLabel: 'পাথ',
    queryLabel: 'কোয়েরি স্ট্রিং',
    lengthMetric: 'মোট দৈর্ঘ্য',
    entropyMetric: 'হোস্ট এন্ট্রপি',
    subDepthMetric: 'সাবডোমেইন স্তর',
    encodedMetric: 'এনকোডেড অংশ',
    ssrfHeading: 'অভ্যন্তরীণ / SSRF নিরাপত্তা শ্রেণি',
    scoreBreakdownToggle: 'URL স্কোরের হিসাব দেখুন',
    observationsHeading: 'ডোমেইন ও গঠন পর্যবেক্ষণ',
    indicatorsHeading: 'শনাক্তকৃত কাঠামোগত সূচক',
    indicatorsEmpty: 'কোনো সন্দেহজনক কাঠামোগত সূচক পাওয়া যায়নি। তবে লাইভ খ্যাতি অযাচাইকৃত।',
    checksHeading: 'সিনট্যাক্স চেকলিস্ট',
    actionsHeading: 'করণীয় পরামর্শ',
    limitationsHeading: 'যাচাইয়ের সীমাবদ্ধতা',
    copyReport: 'URL রিপোর্ট কপি করুন',
    copied: 'কপি হয়েছে',
    sendToWorkspace: 'মেসেজ ওয়ার্কস্পেসে বিশ্লেষণ করুন',
    sampleLabels: {
      legit: 'অফিসিয়াল HTTPS',
      lookalike: 'ছদ্মবেশী বানান',
      subdomain: 'সাবডোমেইন ছদ্মবেশ',
      userinfo: 'Userinfo "@" কৌশল',
      metadataIp: 'মেটাডেটা IP (SSRF)',
      malformed: 'নিষিদ্ধ স্কিম',
    },
  },
  safety: {
    heading: 'সুরক্ষা কেন্দ্র',
    subtitle: 'ক্লিক, উত্তর বা অর্থ প্রদানের আগে নিজেকে সুরক্ষিত রাখতে ব্যবহারিক নির্দেশিকা ও চেকলিস্ট।',
    warningSignsTitle: 'সাধারণ সতর্কীকরণ লক্ষণ',
    checklistTitle: 'যাচাই চেকলিস্ট',
    progressLabel: 'সম্পন্ন',
    resetChecklist: 'চেকলিস্ট রিসেট করুন',
  },
  about: {
    heading: 'RedFlag AI সম্পর্কে',
    subtitle: 'একটি মূলনীতির ওপর নির্মিত ব্যাখ্যাযোগ্য ও বহুভাষিক ডিজিটাল ট্রাস্ট প্ল্যাটফর্ম: সিদ্ধান্তের আগে প্রমাণ।',
    missionTitle: 'প্রমাণভিত্তিক বিশ্লেষণ কেন জরুরি',
    missionBody:
      'শিক্ষার্থী, চাকরিপ্রার্থী ও সাধারণ ইন্টারনেট ব্যবহারকারীরা প্রায়ই স্কলারশিপ, ইন্টার্নশিপ ও ফিশিং প্রতারণার শিকার হন। RedFlag AI পর্যবেক্ষিত তথ্যকে ব্যাখ্যা থেকে আলাদা করে, প্রতিটি উদ্ধৃতি মূল লেখার সাথে যাচাই করে এবং স্বচ্ছ নিয়মে ঝুঁকি নির্ধারণ করে।',
    scoringTitle: 'স্বচ্ছ ঝুঁকি স্কোরিং ওজন (v1.1)',
    scoringBody:
      'Gemini সূচক ও উদ্ধৃতি বের করে, কিন্তু চূড়ান্ত স্কোর নির্ধারণ করে না। সার্ভারের নির্ধারিত নিয়ম AI-আহৃত ও উদ্ধৃতি-সমর্থিত সূচকে নিচের ওজন প্রয়োগ করে, একই বিভাগের পুনরাবৃত্তি ৩৫%-এ নামায় এবং তথ্যের অনুপস্থিতিতে ০ পয়েন্ট যোগ করে। উদ্ধৃতি মেলা মানে লেখাটি বার্তায় আছে—AI ব্যাখ্যাটি বাস্তবে সত্য তার প্রমাণ নয়।',
    colIndicator: 'সূচকের ধরন',
    colFamily: 'বিভাগ',
    colWeight: 'মূল ওজন',
    colMeaning: 'কখন শনাক্ত হয়',
    multipliersNote: 'তীব্রতা গুণক: কম ০.৬× · মাঝারি ১.০× · উচ্চ ১.২৫× · গুরুতর ১.৪×। স্তর: কম (০–২৪), মাঝারি (২৫–৪৯), উচ্চ (৫০–৭৪), গুরুতর (৭৫–১০০)।',
    privacyTitle: 'গোপনীয়তা ও নিরাপত্তা নকশা',
    privacyItems: [
      'API কী সম্পূর্ণভাবে সার্ভারেই থাকে; ব্রাউজারে কখনো পাঠানো হয় না।',
      'বিশ্লেষণের জন্য আপনার বার্তা Google Gemini API-তে পাঠানো হয়। বাহ্যিক সেবা প্রদানকারীর ডেটা সংরক্ষণ নীতি RedFlag AI নিয়ন্ত্রণ করে না—সংবেদনশীল তথ্য দেওয়ার আগে Google Gemini-এর শর্তাবলী দেখুন।',
      'RedFlag AI-এর নিজস্ব কোনো ডেটাবেস, অ্যাকাউন্ট বা বার্তার ইতিহাস সংরক্ষণ ব্যবস্থা নেই এবং অ্যাপ লগে ব্যবহারকারীর লেখা লেখা হয় না।',
      'প্রম্পট ইনজেকশন ঠেকাতে ইনপুট এলোমেলো ক্রিপ্টোগ্রাফিক সীমানার ভেতরে রাখা হয়।',
      'প্রদত্ত URL সার্ভার কখনো ভিজিট, DNS সমাধান বা রান করে না।',
      'বিপজ্জনক স্কিম (javascript:, data:, file:) এবং প্রাইভেট/মেটাডেটা IP ব্লক ও চিহ্নিত করা হয়।',
      'সকল এন্ডপয়েন্টে Zod ভ্যালিডেশন, নিরাপদ trust-proxy কনফিগারেশন, IP ও বৈশ্বিক রেট লিমিট এবং কনকারেন্সি সীমা চালু আছে।',
    ],
    limitationsTitle: 'পরিচিত সীমাবদ্ধতা',
    limitationsItems: [
      'হিউরিস্টিক ঝুঁকি স্কোর AI-আহৃত ও উদ্ধৃতি-সমর্থিত সূচক থেকে গণনা করা হয়—এটি প্রতারণার পরিসংখ্যানগতভাবে ক্যালিব্রেটেড সম্ভাবনা নয়।',
      'মূল উদ্ধৃতি মিললে কেবল নিশ্চিত হয় যে অংশটি লেখায় আছে—এটি তথ্যের বাস্তব সত্যতা বা AI ব্যাখ্যার নির্ভুলতা স্বাধীনভাবে প্রমাণ করে না।',
      'লাইভ ডোমেইন খ্যাতি, WHOIS, TLS সনদ বা ব্লকলিস্ট যাচাই করা হয় না।',
      'হ্যাক হওয়া বৈধ ওয়েবসাইট বা স্পষ্ট লক্ষণহীন প্রতারণামূলক বার্তা কম ঝুঁকি দেখাতে পারে।',
      'গুরুত্বপূর্ণ অর্থপ্রদান, স্কলারশিপ বা চাকরির অফার সর্বদা স্বাধীন অফিসিয়াল মাধ্যমে যাচাই করুন।',
    ],
    indicatorDescriptions: {
      credential_theft: 'পাসওয়ার্ড, পিন, OTP বা ভুয়া লগইনের মাধ্যমে তথ্য চাওয়া।',
      advance_fee_request: 'সন্দেহজনক অগ্রিম রিলিজ, সিট বুকিং, ভিসা বা কিট ফি দাবি (বিশেষত ব্যক্তিগত মাধ্যমে বা চাপে)—অফিসিয়াল পোর্টালের প্রকাশিত সাধারণ আবেদন ফি নয়।',
      unusual_payment_method: 'ক্রিপ্টো, গিফট কার্ড, ওয়্যার ট্রান্সফার বা ব্যক্তিগত ওয়ালেটে পেমেন্ট নির্দেশ।',
      sensitive_info_request: 'পাসপোর্ট, NID/CNIC, ব্যাংক তথ্য বা কর সংক্রান্ত তথ্য অকালে চাওয়া।',
      deceptive_link: 'নকল বানান, শর্টেনার, সরাসরি IP বা বিভ্রান্তিকর রিডাইরেক্ট লিংক।',
      impersonation: 'যোগাযোগের ডোমেইন বা ধরন না মিলে অফিসিয়াল পরিচয় দাবি করা।',
      artificial_urgency: 'অল্প সময়সীমা, অ্যাকাউন্ট বন্ধের হুমকি বা ভয়ের চাপ সৃষ্টি।',
      unrealistic_promise: 'নিশ্চিত নির্বাচন বা অল্প কাজে অস্বাভাবিক উচ্চ বেতনের প্রতিশ্রুতি।',
      suspicious_contact_channel: 'অফিসিয়াল প্রক্রিয়া ফ্রি ইমেইল বা ব্যক্তিগত WhatsApp/Telegram-এ নেওয়া।',
      unsolicited_offer_anomaly: 'আবেদন ছাড়া অপ্রত্যাশিত পুরস্কার বা নির্বাচনের দাবি।',
      language_manipulation: 'গোপন রাখার চাপ বা মানসিক প্রভাব বিস্তার (ব্যাকরণ বা অ-ইংরেজি ভাষা নয়)।',
    },
  },
  footer: {
    copyright: 'RedFlag AI — বিশ্বাস করার আগে ভাবুন।',
    note: 'এটি সহায়ক হিউরিস্টিক বিশ্লেষণ। গুরুত্বপূর্ণ যোগাযোগ অফিসিয়াল মাধ্যমে যাচাই করুন।',
  },
};

const ur: Translations = {
  metaTitle: 'RedFlag AI — بھروسہ کرنے سے پہلے سوچیں',
  brandName: 'RedFlag AI',
  tagline: 'بھروسہ کرنے سے پہلے سوچیں۔',
  nav: {
    home: 'ہوم',
    analyze: 'تجزیہ',
    results: 'رپورٹ',
    urlCheck: 'URL جانچ',
    safety: 'حفاظتی مرکز',
    about: 'تعارف',
    menuOpen: 'مینو کھولیں',
    menuClose: 'مینو بند کریں',
  },
  categories: {
    scholarship: 'اسکالرشپ اور تعلیم',
    internship_job: 'انٹرن شپ اور ملازمت',
    email_sms: 'ای میل اور SMS',
    social_messaging: 'سوشل میڈیا اور پیغامات',
    general: 'عام مشکوک مواد',
  },
  riskLevels: {
    insufficient_evidence: 'ناکافی شواہد',
    low: 'کم خطرہ',
    medium: 'درمیانہ خطرہ',
    high: 'زیادہ خطرہ',
    critical: 'انتہائی سنگین خطرہ',
  },
  severities: {
    low: 'کم',
    medium: 'درمیانہ',
    high: 'زیادہ',
    critical: 'سنگین',
  },
  hero: {
    eyebrow: 'ڈیجیٹل اعتماد اور خطرات کی آگاہی',
    titleStart: 'نتیجے سے پہلے شواہد۔',
    titleAccent: 'بھروسہ کرنے سے پہلے سوچیں۔',
    subtitle:
      'مشکوک اسکالرشپ، انٹرن شپ، ای میلز، پیغامات اور لنکس کا اصل اقتباسات، متعین اسکور اور اردو، بنگالی و انگریزی وضاحت کے ساتھ تجزیہ کریں۔',
    ctaAnalyze: 'پیغام کا تجزیہ کریں',
    ctaUrl: 'URL چیک کریں',
    pipelineHeading: 'RedFlag AI کیسے کام کرتا ہے',
    pipelineSub: 'چار شفاف مراحل اصل حقائق کو AI تشریح اور حتمی اسکور سے الگ رکھتے ہیں۔',
    pipelineSteps: [
      {
        title: '01. صفائی اور علیحدگی',
        detail: 'خطرناک کنٹرول حروف ہٹا کر غیر معتبر متن کو محفوظ حد بندیوں میں بند کیا جاتا ہے تاکہ پرامپٹ انجیکشن ناکام رہے۔',
      },
      {
        title: '02. منظم شواہد کا اخراج',
        detail: 'Gemini اصل اقتباسات، مشکوک علامات، غیر مصدقہ دعوے اور غائب معلومات نکالتا ہے—خود اسکور نہیں لگاتا۔',
      },
      {
        title: '03. اقتباسات کی تصدیق',
        detail: 'ویلیڈیٹر غلط JSON مسترد کرتا ہے، من گھڑت اقتباسات ہٹاتا ہے اور درست مقامات کی نشاندہی کرتا ہے۔',
      },
      {
        title: '04. متعین اسکورنگ',
        detail: 'دستاویزی وزن اور دہری گنتی روکنے والے اصول 0 تا 100 کا یکساں ہیورسٹک اسکور نکالتے ہیں۔',
      },
    ],
    pillarsHeading: 'شفافیت کے اصول',
    pillars: [
      {
        title: 'صرف اقتباس شدہ شواہد',
        body: 'ہر انتباہ کے ساتھ آپ کے اصل متن سے ہو بہو اقتباس ہونا ضروری ہے۔ بے بنیاد نکات دکھائے بغیر ہٹا دیے جاتے ہیں۔',
      },
      {
        title: 'متعین اسکورنگ قوانین',
        body: 'حتمی اسکور AI نہیں بلکہ واضح ریاضیاتی اصولوں سے طے ہوتا ہے تاکہ نتیجہ قابلِ اعتماد اور دہرایا جا سکے۔',
      },
      {
        title: 'محفوظ اسٹیٹک URL جانچ',
        body: 'سرور مشکوک لنکس کو کبھی نہیں کھولتا؛ صرف ساخت، نقل اور انکوڈنگ کا آف لائن تجزیہ کرتا ہے۔',
      },
      {
        title: 'مقامی ڈیٹابیس نہیں',
        body: 'کوئی اکاؤنٹ یا ایپ ڈیٹابیس نہیں ہے۔ درج کردہ متن تجزیے کے لیے Google Gemini کو بھیجا جاتا ہے اور RedFlag AI اسے محفوظ نہیں کرتا۔',
      },
    ],
    demoHeading: 'فرضی مثالوں سے آزمائیں',
    demoSubtitle: 'ورک اسپیس میں مشکوک یا مستند مثال لوڈ کر کے اصل AI تجزیہ چلا کر دیکھیں۔',
    fictionalBadge: 'فرضی مثال',
    legitimateBadge: 'فرضی مستند مثال',
    loadDemo: 'ورک اسپیس میں لوڈ کریں',
  },
  workspace: {
    heading: 'پیغام تجزیہ ورک اسپیس',
    subtitle: 'مشکوک پیغام چسپاں کریں، قسم اور وضاحتی زبان منتخب کریں، اور شواہد پر مبنی رپورٹ دیکھیں۔',
    categoryLabel: 'مواد کی قسم',
    textLabel: 'مشکوک متن',
    placeholder: 'مکمل ای میل، SMS، WhatsApp پیغام، اسکالرشپ اعلان یا ملازمت کی پیشکش یہاں پیسٹ کریں...',
    languageLabel: 'وضاحت کی زبان',
    quotePreserveHint: 'ثبوتی اقتباسات اپنی اصل زبان میں محفوظ رہتے ہیں۔',
    analyzeButton: 'تجزیہ شروع کریں',
    analyzingButton: 'تجزیہ جاری ہے...',
    clearButton: 'صاف کریں',
    charLimitExceeded: 'متن ۱۲,۰۰۰ حروف کی حد سے زیادہ ہے۔ براہِ کرم اسے مختصر کریں۔',
    minCharError: 'تجزیہ کے لیے کم از کم ۱۰ حروف درج کریں۔',
    privacyNote: 'اصل پاس ورڈ، کارڈ نمبر یا شناختی دستاویزات کی تصاویر نہ ڈالیں۔ درج کردہ متن تجزیے کے لیے Google Gemini کو بھیجا جاتا ہے؛ RedFlag AI اسے اپنے ڈیٹابیس میں محفوظ نہیں کرتا۔',
    demosHeading: 'فرضی مثالیں',
    demosNote: 'ہر مثال براہِ راست سرور کی Gemini پائپ لائن سے گزرتی ہے۔',
    loadDemo: 'لوڈ کریں',
    scanningSteps: [
      'متن کو صاف اور محفوظ حد میں بند کیا جا رہا ہے',
      'Gemini کے ذریعے علامات کا اخراج جاری ہے',
      'اصل متن سے اقتباسات کی تصدیق ہو رہی ہے',
      'متعین اسکور اور URL کی جانچ ہو رہی ہے',
    ],
    retry: 'دوبارہ کوشش کریں',
    networkError: 'سرور سے رابطہ نہیں ہو سکا۔ براہِ کرم دوبارہ کوشش کریں۔',
    apiUnavailable: 'سرور پر AI API کلید ترتیب نہیں دی گئی۔ URL چیک ٹول مکمل فعال ہے۔',
    serverOffline: 'سرور دستیاب نہیں',
  },
  results: {
    emptyTitle: 'ابھی کوئی تجزیہ رپورٹ موجود نہیں',
    emptyBody: 'شواہد پر مبنی رپورٹ دیکھنے کے لیے ورک اسپیس میں پیغام درج کریں یا فرضی مثال لوڈ کریں۔',
    emptyCta: 'ورک اسپیس کھولیں',
    newAnalysis: 'نیا تجزیہ',
    copyReport: 'رپورٹ کاپی کریں',
    copied: 'کاپی ہو گیا',
    printReport: 'پرنٹ کریں',
    downloadPdf: 'PDF رپورٹ ڈاؤن لوڈ کریں',
    downloadingPdf: 'PDF تیار ہو رہی ہے...',
    copyQuote: 'اقتباس کاپی کریں',
    reportId: 'رپورٹ آئی ڈی',
    category: 'قسم',
    modelLabel: 'ماڈل',
    scoreLabel: 'ہیورسٹک خطرے کا اسکور',
    heuristicNote: 'یہ صرف ہیورسٹک اندازہ ہے—دھوکہ دہی کا شماریاتی امکان نہیں۔',
    tocSummary: 'خلاصہ',
    tocHighlights: 'ہائی لائٹ شدہ متن',
    tocEvidence: 'مشاہدہ شدہ شواہد',
    tocIndicators: 'خطرے کی علامات',
    tocUnverified: 'غیر مصدقہ دعوے',
    tocMissing: 'غائب معلومات',
    tocActions: 'اقدامات',
    injectionBannerTitle: 'سیکیورٹی اطلاع: پرامپٹ انجیکشن کوشش الگ کر دی گئی',
    scoreBreakdownToggle: 'متعین اسکور کی تفصیل دیکھیں',
    colFinding: 'علامت',
    colFamily: 'گروپ',
    colBase: 'بنیادی وزن',
    colMult: 'ضرب',
    colApplied: 'لاگو اسکور',
    colRule: 'تکرار کا اصول',
    rawSum: 'خام مجموعہ',
    cappedSum: 'حد بندی اور تکرار کے بعد',
    missingPenalty: 'غائب معلومات کا جرمانہ',
    discardedQuotesNote: 'بے بنیاد اقتباسات ویلیڈیٹر نے مسترد کر کے اسکور سے نکال دیے۔',
    auditTitle: 'اقتباس میل آڈٹ',
    auditFacts: 'اقتباس سے ملنے والے مشاہدات',
    auditFindings: 'اقتباس پر مبنی اشارے',
    auditRejected: 'مسترد اقتباسات',
    auditScript: 'پہچانی گئی رسم الخط',
    highlightHeading: 'اصل متن میں نمایاں حصے',
    highlightHint: 'متعلقہ تفصیل دیکھنے کے لیے نمایاں فقرے پر کلک کریں۔',
    embeddedUrlsHeading: 'پیغام میں موجود URLs (اسٹیٹک جانچ)',
    inspectUrlBtn: 'URL چیک کریں',
    observedHeading: 'مشاہدہ شدہ شواہد',
    observedEmpty: 'کوئی براہِ راست مشاہداتی اقتباس نہیں نکلا۔',
    findingsHeading: 'مشکوک علامات',
    findingsEmpty: 'اس متن میں اقتباس پر مبنی کوئی مشکوک علامت سامنے نہیں آئی۔ اہم دعوؤں کی پھر بھی آزادانہ تصدیق کریں۔',
    supportingQuote: 'اصل اقتباس',
    explanation: 'وضاحت',
    whyItMatters: 'یہ کیوں اہم ہے',
    recommendedAction: 'تجویز کردہ اقدام',
    unverifiedHeading: 'غیر مصدقہ دعوے',
    unverifiedEmpty: 'کوئی الگ غیر مصدقہ دعویٰ نشان زد نہیں ہوا۔',
    missingHeading: 'غائب معلومات',
    missingEmpty: 'کوئی بڑی معلوماتی کمی نہیں ملی۔ معلومات کی کمی اسکور نہیں بڑھاتی۔',
    legitimateHeading: 'مصدقہ یا غیر جانبدار علامات',
    actionsHeading: 'آئندہ اقدامات',
    limitationsHeading: 'تجزیہ کی حدود',
    exportedReportTitle: 'RedFlag AI — تجزیہ رپورٹ',
  },
  urlIntel: {
    heading: 'URL انٹیلی جنس',
    subtitle: 'لنک کھولے بغیر اس کی ساخت، ڈومین، سب ڈومین، IP انکوڈنگ اور نقل کے پیٹرن محفوظ طریقے سے پرکھیں۔',
    inputLabel: 'جانچ کے لیے URL',
    placeholder: 'https://example.edu/scholarships',
    analyzeBtn: 'URL چیک کریں',
    analyzingBtn: 'جانچ جاری ہے...',
    clearBtn: 'صاف کریں',
    samplesLabel: 'فوری آزمائشی مثالیں',
    emptyTitle: 'اسٹیٹک URL جانچ کے لیے تیار',
    emptyBody: 'کوئی بھی HTTP یا HTTPS لنک درج کریں اور آف لائن ساختی جانچ کے ذریعے ممکنہ خطرات دیکھیں۔',
    staticBadge: 'صرف اسٹیٹک تجزیہ · لنک نہیں کھولا جاتا',
    reputationUnavailable: 'لائیو ڈومین شہرت کی تصدیق دستیاب نہیں',
    submittedUrlLabel: 'درج کردہ URL (سادہ متن — کلک کے قابل نہیں)',
    syntaxScoreLabel: 'اسٹیٹک سینٹیکس اسکور',
    anatomyHeading: 'URL کی تفصیلی ساخت',
    protocolLabel: 'پروٹوکول',
    assumedLabel: 'فرضی',
    subdomainLabel: 'سب ڈومین',
    domainLabel: 'رجسٹرڈ ڈومین',
    tldLabel: 'TLD',
    portLabel: 'پورٹ',
    pathLabel: 'پاتھ',
    queryLabel: 'کوئری اسٹرنگ',
    lengthMetric: 'کل لمبائی',
    entropyMetric: 'ہوسٹ اینٹروپی',
    subDepthMetric: 'سب ڈومین گہرائی',
    encodedMetric: 'انکوڈ شدہ حصے',
    ssrfHeading: 'اندرونی / SSRF حفاظتی درجہ بندی',
    scoreBreakdownToggle: 'URL اسکور کی تفصیل دیکھیں',
    observationsHeading: 'ڈومین اور ساختی مشاہدات',
    indicatorsHeading: 'دریافت شدہ ساختی علامات',
    indicatorsEmpty: 'کوئی ساختی فریب کاری کی علامت نہیں ملی۔ تاہم لائیو شہرت غیر مصدقہ ہے۔',
    checksHeading: 'سینٹیکس چیک لسٹ',
    actionsHeading: 'تجویز کردہ اقدامات',
    limitationsHeading: 'تصدیق کی حدود',
    copyReport: 'URL رپورٹ کاپی کریں',
    copied: 'کاپی ہو گیا',
    sendToWorkspace: 'پیغام ورک اسپیس میں تجزیہ کریں',
    sampleLabels: {
      legit: 'سرکاری HTTPS',
      lookalike: 'جعلی املا نقل',
      subdomain: 'سب ڈومین دھوکہ',
      userinfo: 'Userinfo "@" چال',
      metadataIp: 'میٹا ڈیٹا IP (SSRF)',
      malformed: 'ممنوعہ اسکیم',
    },
  },
  safety: {
    heading: 'حفاظتی مرکز',
    subtitle: 'کلک، جواب یا ادائیگی سے پہلے خود کو محفوظ رکھنے کے لیے عملی رہنمائی اور تصدیقی چیک لسٹ۔',
    warningSignsTitle: 'عام خطرے کی علامات',
    checklistTitle: 'تصدیقی چیک لسٹ',
    progressLabel: 'مکمل',
    resetChecklist: 'چیک لسٹ ری سیٹ کریں',
  },
  about: {
    heading: 'RedFlag AI کا تعارف',
    subtitle: 'ایک واضح اصول پر مبنی وضاحتی اور کثیر لسانی ڈیجیٹل اعتماد کا نظام: نتیجے سے پہلے شواہد۔',
    missionTitle: 'شواہد پہلے کیوں ضروری ہیں',
    missionBody:
      'طلبہ، ملازمت کے متلاشی اور عام صارفین کو جدید اسکالرشپ دھوکوں، جعلی انٹرن شپس اور فشنگ پیغامات کا سامنا ہوتا ہے۔ RedFlag AI خام مشاہدات کو تشریح سے الگ کرتا ہے، ہر اقتباس کی تصدیق کرتا ہے اور واضح اصولوں پر اسکور دیتا ہے۔',
    scoringTitle: 'شفاف خطرے کے اسکور کا وزن (v1.1)',
    scoringBody:
      'Gemini صرف علامات اور اقتباسات نکالتا ہے، حتمی اسکور نہیں۔ سرور کے متعین اصول ماڈل کے نکالے گئے اقتباس پر مبنی اشاروں پر نیچے دیے گئے وزن لگاتے ہیں، ایک ہی گروپ کی تکرار کو ۳۵٪ کرتے ہیں اور معلومات کی کمی پر ۰ پوائنٹ لگاتے ہیں۔ اقتباس کا میل کھانا صرف اس کی متن میں موجودگی ثابت کرتا ہے، نہ کہ AI تشریح کی حقیقی سچائی۔',
    colIndicator: 'علامت کی قسم',
    colFamily: 'تکرار کا گروپ',
    colWeight: 'بنیادی وزن',
    colMeaning: 'کب لاگو ہوتی ہے',
    multipliersNote: 'شدت کے ضارب: کم 0.6× · درمیانہ 1.0× · زیادہ 1.25× · سنگین 1.4×۔ درجات: کم (0–24)، درمیانہ (25–49)، زیادہ (50–74)، سنگین (75–100)۔',
    privacyTitle: 'پرائیویسی اور سیکیورٹی ڈیزائن',
    privacyItems: [
      'API کلید صرف سرور پر رہتی ہے اور براؤزر میں کبھی ظاہر نہیں ہوتی۔',
      'درج کردہ متن تجزیے کے لیے Google Gemini API کو بھیجا جاتا ہے۔ بیرونی سروس کی ڈیٹا برقراری یا لاگنگ پالیسی RedFlag AI کے کنٹرول میں نہیں—حساس مواد ڈالنے سے پہلے Google Gemini کی شرائط دیکھیں۔',
      'RedFlag AI اپنا کوئی ڈیٹابیس، اکاؤنٹ یا پیغامات کا ریکارڈ نہیں رکھتا اور ایپ لاگز میں صارف کا متن درج نہیں کرتا۔',
      'پرامپٹ انجیکشن سے بچاؤ کے لیے متن کو بے ترتیب سیکیورٹی ٹیگز میں بند کیا جاتا ہے۔',
      'درج کردہ URL کو سرور کبھی کھولتا، DNS چیک کرتا یا چلاتا نہیں ہے۔',
      'خطرناک اسکیمز (javascript:, data:, file:) اور پرائیویٹ/میٹا ڈیٹا IPs کو بلاک اور نشان زد کیا جاتا ہے۔',
      'تمام API راستے Zod سے تصدیق شدہ ہیں اور محفوظ trust-proxy، فی-IP اور عالمی ریٹ لِمٹ نیز کنکرنسی حد کے تحت کام کرتے ہیں۔',
    ],
    limitationsTitle: 'معلوم حدود',
    limitationsItems: [
      'ہیورسٹک خطرے کا اسکور ماڈل کے نکالے گئے اقتباس پر مبنی اشاروں سے بنتا ہے اور یہ دھوکہ دہی کا شماریاتی طور پر کیلیبریٹڈ امکان نہیں ہے۔',
      'ہو بہو اقتباس کا ملنا صرف متن میں موجودگی ثابت کرتا ہے—یہ حقیقی سچائی یا AI تشریح کے درست ہونے کی آزاد تصدیق نہیں ہے۔',
      'لائیو ڈومین شہرت، WHOIS، TLS سرٹیفکیٹ اور بلاک لسٹ جانچ دستیاب نہیں ہے۔',
      'ہیک شدہ درست ویب سائٹ یا صاف دکھنے والا جعلی پیغام بھی کم خطرہ دکھا سکتا ہے۔',
      'اہم ادائیگی، اسکالرشپ یا ملازمت کی تصدیق ہمیشہ آزاد سرکاری ذرائع سے کریں۔',
    ],
    indicatorDescriptions: {
      credential_theft: 'پاس ورڈ، پن، OTP یا جعلی لاگ ان مانگنا۔',
      advance_fee_request: 'مشکوک پیشگی ریلیز، سیٹ بُکنگ، ویزا یا کٹ فیس کا مطالبہ (خصوصاً ذاتی ذرائع یا دباؤ کے ساتھ)—آفیشل پورٹل پر شائع شدہ عام درخواست فیس نہیں۔',
      unusual_payment_method: 'کرپٹو، گفٹ کارڈ، وائر ٹرانسفر یا ذاتی والیٹ ادائیگی۔',
      sensitive_info_request: 'وقت سے پہلے پاسپورٹ، شناختی کارڈ یا بینک تفصیلات مانگنا۔',
      deceptive_link: 'جعلی املا، شارٹنر، IP لنک یا گمراہ کن ری ڈائریکٹ۔',
      impersonation: 'ڈومین یا لہجے کے بغیر سرکاری اختیار کا دعویٰ۔',
      artificial_urgency: 'قلیل وقت، اکاؤنٹ معطلی کی دھمکی یا خوف پر مبنی دباؤ۔',
      unrealistic_promise: 'یقینی انتخاب یا کم کام کے بدلے غیر معمولی تنخواہ کا وعدہ۔',
      suspicious_contact_channel: 'سرکاری عمل کو مفت ای میل یا ذاتی واٹس ایپ پر منتقل کرنا۔',
      unsolicited_offer_anomaly: 'درخواست کے بغیر غیر متوقع انعام یا انتخاب کا اعلان۔',
      language_manipulation: 'رازداری کا دباؤ یا جذباتی مجبوری (گرامر یا غیر انگریزی زبان ہرگز نہیں)۔',
    },
  },
  footer: {
    copyright: 'RedFlag AI — بھروسہ کرنے سے پہلے سوچیں۔',
    note: 'یہ صرف معاون ہیورسٹک تجزیہ ہے۔ اہم معلومات کی سرکاری ذرائع سے تصدیق کریں۔',
  },
};

export const I18N: Record<Language, Translations> = { en, bn, ur };
