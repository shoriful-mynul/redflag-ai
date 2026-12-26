import type { Language, RiskLevel } from '../shared/types.ts';

export type ServerErrorCode =
  | 'INVALID_REQUEST'
  | 'TEXT_TOO_SHORT'
  | 'TEXT_TOO_LONG'
  | 'PAYLOAD_TOO_LARGE'
  | 'MALFORMED_JSON'
  | 'RATE_LIMITED'
  | 'SERVER_BUSY'
  | 'MISSING_API_KEY'
  | 'UPSTREAM_AUTH'
  | 'UPSTREAM_RATE_LIMIT'
  | 'UPSTREAM_QUOTA_EXHAUSTED'
  | 'UPSTREAM_TIMEOUT'
  | 'UPSTREAM_MODEL_ERROR'
  | 'INVALID_MODEL_JSON'
  | 'INVALID_MODEL_SCHEMA'
  | 'INTERNAL_ERROR';

export const SERVER_ERROR_MESSAGES: Record<Language, Record<ServerErrorCode, string>> = {
  en: {
    INVALID_REQUEST: 'The request could not be validated. Check your input and try again.',
    TEXT_TOO_SHORT: 'Please enter at least 10 characters of content to analyze.',
    TEXT_TOO_LONG: 'Submitted text exceeds the 12,000 character limit.',
    PAYLOAD_TOO_LARGE: 'Request body exceeds the maximum allowed size.',
    MALFORMED_JSON: 'Malformed JSON request body.',
    RATE_LIMITED: 'Too many requests. Please wait a minute before analyzing again.',
    SERVER_BUSY: 'The analysis service is currently handling too many simultaneous requests. Please retry in a few seconds.',
    MISSING_API_KEY: 'GEMINI_API_KEY is not configured on the server.',
    UPSTREAM_AUTH: 'The server API key was rejected or lacks permission.',
    UPSTREAM_RATE_LIMIT: 'The AI service is temporarily rate-limited. Please wait a moment and retry.',
    UPSTREAM_QUOTA_EXHAUSTED:
      'The server has reached its Gemini API usage quota (for example, the Free Tier daily request limit). Please try again after the quota resets or update the API tier. URL Check remains fully available.',
    UPSTREAM_TIMEOUT: 'Analysis timed out while waiting for the AI service. Please try again.',
    UPSTREAM_MODEL_ERROR: 'The AI analysis service encountered an error. Please retry shortly.',
    INVALID_MODEL_JSON: 'The AI returned an invalid non-JSON response. Please retry.',
    INVALID_MODEL_SCHEMA: 'The AI response did not match the required evidence schema. Please retry.',
    INTERNAL_ERROR: 'An unexpected server error occurred. Please try again.',
  },
  bn: {
    INVALID_REQUEST: 'অনুরোধটি যাচাই করা যায়নি। আপনার ইনপুট পরীক্ষা করে আবার চেষ্টা করুন।',
    TEXT_TOO_SHORT: 'বিশ্লেষণের জন্য অনুগ্রহ করে অন্তত ১০টি অক্ষরের বার্তা লিখুন।',
    TEXT_TOO_LONG: 'প্রদত্ত লেখা ১২,০০০ অক্ষরের সীমা অতিক্রম করেছে।',
    PAYLOAD_TOO_LARGE: 'অনুরোধের আকার অনুমোদিত সীমার চেয়ে বড়।',
    MALFORMED_JSON: 'JSON অনুরোধটি সঠিক ফরম্যাটে নেই।',
    RATE_LIMITED: 'অনেক বেশি অনুরোধ পাঠানো হয়েছে। আবার চেষ্টা করার আগে এক মিনিট অপেক্ষা করুন।',
    SERVER_BUSY: 'বিশ্লেষণ সেবাটি বর্তমানে একসাথে অনেকগুলো অনুরোধ প্রক্রিয়া করছে। কয়েক সেকেন্ড পর আবার চেষ্টা করুন।',
    MISSING_API_KEY: 'সার্ভারে GEMINI_API_KEY কনফিগার করা হয়নি।',
    UPSTREAM_AUTH: 'সার্ভারের API কী প্রত্যাখ্যাত হয়েছে অথবা প্রয়োজনীয় অনুমতি নেই।',
    UPSTREAM_RATE_LIMIT: 'AI সেবা সাময়িকভাবে সীমিত আছে। কিছুক্ষণ অপেক্ষা করে আবার চেষ্টা করুন।',
    UPSTREAM_QUOTA_EXHAUSTED:
      'সার্ভারের Gemini API ব্যবহারের কোটা (যেমন ফ্রি টিয়ারের দৈনিক সীমা) শেষ হয়ে গেছে। কোটা রিসেট হওয়ার পর চেষ্টা করুন অথবা API টিয়ার আপগ্রেড করুন। URL যাচাই টুলটি সচল আছে।',
    UPSTREAM_TIMEOUT: 'AI সেবার উত্তরের জন্য অপেক্ষা করার সময় শেষ হয়ে গেছে। আবার চেষ্টা করুন।',
    UPSTREAM_MODEL_ERROR: 'AI বিশ্লেষণ সেবায় একটি ত্রুটি ঘটেছে। কিছুক্ষণ পর আবার চেষ্টা করুন।',
    INVALID_MODEL_JSON: 'AI বৈধ JSON উত্তর দেয়নি। অনুগ্রহ করে আবার চেষ্টা করুন।',
    INVALID_MODEL_SCHEMA: 'AI উত্তরটি প্রয়োজনীয় প্রমাণ কাঠামোর সাথে মেলেনি। আবার চেষ্টা করুন।',
    INTERNAL_ERROR: 'সার্ভারে একটি অপ্রত্যাশিত ত্রুটি ঘটেছে। আবার চেষ্টা করুন।',
  },
  ur: {
    INVALID_REQUEST: 'درخواست کی تصدیق نہیں ہو سکی۔ براہِ کرم اپنا متن چیک کر کے دوبارہ کوشش کریں۔',
    TEXT_TOO_SHORT: 'تجزیہ کے لیے براہِ کرم کم از کم ۱۰ حروف کا متن درج کریں۔',
    TEXT_TOO_LONG: 'درج کردہ متن ۱۲,۰۰۰ حروف کی حد سے زیادہ ہے۔',
    PAYLOAD_TOO_LARGE: 'درخواست کا حجم مقررہ حد سے زیادہ ہے۔',
    MALFORMED_JSON: 'JSON درخواست کا فارمیٹ درست نہیں ہے۔',
    RATE_LIMITED: 'بہت زیادہ درخواستیں موصول ہوئیں۔ دوبارہ کوشش سے پہلے ایک منٹ انتظار کریں۔',
    SERVER_BUSY: 'تجزیہ سروس اس وقت بیک وقت بہت سی درخواستیں سنبھال رہی ہے۔ چند سیکنڈ بعد دوبارہ کوشش کریں۔',
    MISSING_API_KEY: 'سرور پر GEMINI_API_KEY ترتیب نہیں دی گئی ہے۔',
    UPSTREAM_AUTH: 'سرور کی API کلید مسترد کر دی گئی یا اسے اجازت نہیں ہے۔',
    UPSTREAM_RATE_LIMIT: 'AI سروس عارضی طور پر محدود ہے۔ تھوڑی دیر انتظار کر کے دوبارہ کوشش کریں۔',
    UPSTREAM_QUOTA_EXHAUSTED:
      'سرور کا Gemini API استعمال کوٹہ (مثلاً فری ٹیئر کی یومیہ حد) مکمل ہو گیا ہے۔ کوٹہ ری سیٹ ہونے کے بعد کوشش کریں یا API ٹیئر اپ گریڈ کریں۔ URL چیک ٹول مکمل فعال ہے۔',
    UPSTREAM_TIMEOUT: 'AI سروس کے جواب کا وقت ختم ہو گیا۔ براہِ کرم دوبارہ کوشش کریں۔',
    UPSTREAM_MODEL_ERROR: 'AI تجزیہ سروس میں خرابی آئی ہے۔ براہِ کرم دوبارہ کوشش کریں۔',
    INVALID_MODEL_JSON: 'AI نے درست JSON جواب نہیں دیا۔ براہِ کرم دوبارہ کوشش کریں۔',
    INVALID_MODEL_SCHEMA: 'AI کا جواب مطلوبہ شواہد کے ڈھانچے کے مطابق نہیں تھا۔ دوبارہ کوشش کریں۔',
    INTERNAL_ERROR: 'سرور میں ایک غیر متوقع خرابی پیش آئی۔ براہِ کرم دوبارہ کوشش کریں۔',
  },
};

export function resolveLanguage(raw: unknown): Language {
  if (raw === 'bn' || raw === 'ur' || raw === 'en') {
    return raw;
  }
  return 'en';
}

export function getServerErrorMessage(language: Language, code: ServerErrorCode): string {
  return SERVER_ERROR_MESSAGES[language][code] ?? SERVER_ERROR_MESSAGES.en[code];
}

export const RISK_DISCLAIMERS: Record<Language, string> = {
  en: 'This heuristic score (0–100) is calculated deterministically from model-extracted, quote-grounded indicators. Matching a quote confirms the text appears in your message—it does not independently verify factual truth or represent a statistically calibrated probability of fraud.',
  bn: 'এই হিউরিস্টিক স্কোর (০–১০০) AI-আহৃত ও উদ্ধৃতি-সমর্থিত সূচক থেকে নির্ধারিত নিয়মে গণনা করা হয়। কোনো উদ্ধৃতি মেলা মানে লেখাটি আপনার বার্তায় আছে—এটি তথ্যের বাস্তব সত্যতা প্রমাণ করে না এবং প্রতারণার পরিসংখ্যানগত সম্ভাবনা নয়।',
  ur: 'یہ ہیورسٹک اسکور (0–100) ماڈل کے نکالے گئے اور اقتباس سے منسلک اشاروں پر متعین اصولوں سے شمار کیا جاتا ہے۔ اقتباس کا میل کھانا صرف اس بات کی تصدیق ہے کہ وہ الفاظ پیغام میں موجود ہیں—یہ حقیقی سچائی کی آزاد تصدیق یا دھوکہ دہی کا شماریاتی امکان نہیں ہے۔',
};

export const RISK_LEVEL_REASONS: Record<Language, Record<RiskLevel, string>> = {
  en: {
    insufficient_evidence:
      'The message is too brief or lacks verifiable signals to assign a meaningful heuristic risk rating. Missing information does not increase risk.',
    low: 'Few or no high-risk indicators were verified in the submitted text. Low heuristic risk does not guarantee legitimacy—verify the sender independently if unsure.',
    medium:
      'One or more notable caution indicators were verified. Review the supporting excerpts and confirm details through an official, independent channel before acting.',
    high: 'Multiple or severe risk indicators were verified directly in the text. Pause before paying money, clicking links, or sharing personal documents.',
    critical:
      'Strong, high-severity indicators commonly associated with fraud or credential theft were verified directly in the text. Do not send money, passwords, or OTP codes.',
  },
  bn: {
    insufficient_evidence:
      'বার্তাটি খুবই সংক্ষিপ্ত বা এতে পর্যাপ্ত যাচাইযোগ্য সংকেত নেই। তথ্যের অনুপস্থিতি স্বয়ংক্রিয়ভাবে ঝুঁকি বাড়ায় না।',
    low: 'প্রদত্ত লেখায় খুব কম বা কোনো উচ্চ-ঝুঁকিপূর্ণ সূচক পাওয়া যায়নি। কম ঝুঁকি মানেই শতভাগ নিরাপদ নয়—সন্দেহ হলে স্বাধীনভাবে যাচাই করুন।',
    medium:
      'এক বা একাধিক সতর্কতামূলক সূচক যাচাই করা হয়েছে। কোনো পদক্ষেপ নেওয়ার আগে উদ্ধৃতিগুলো দেখুন এবং অফিসিয়াল মাধ্যমে তথ্য নিশ্চিত করুন।',
    high: 'লেখায় একাধিক বা গুরুতর ঝুঁকি সূচক সরাসরি পাওয়া গেছে। টাকা পাঠানো, লিংকে ক্লিক করা বা ব্যক্তিগত তথ্য দেওয়ার আগে থামুন।',
    critical:
      'প্রতারণা বা তথ্য চুরির সাথে সাধারণত যুক্ত অত্যন্ত গুরুতর সূচক পাওয়া গেছে। কোনো অর্থ, পাসওয়ার্ড বা OTP কোড পাঠাবেন না।',
  },
  ur: {
    insufficient_evidence:
      'پیغام بہت مختصر ہے یا اس میں قابلِ تصدیق علامات ناکافی ہیں۔ معلومات کی کمی خطرے کا اسکور خودبخود نہیں بڑھاتی۔',
    low: 'درج کردہ متن میں کوئی یا بہت کم سنگین خطرے کی علامات ملی ہیں۔ کم اسکور کا مطلب مکمل تحفظ نہیں—شک ہو تو آزادانہ تصدیق کریں۔',
    medium:
      'ایک یا زیادہ احتیاطی علامات کی تصدیق ہوئی ہے۔ کوئی قدم اٹھانے سے پہلے شواہد دیکھیں اور سرکاری ذرائع سے معلومات کی تصدیق کریں۔',
    high: 'متن میں متعدد یا سنگین خطرے کی علامات براہِ راست موجود ہیں۔ رقم بھیجنے، لنک کھولنے یا دستاویزات شیئر کرنے سے پہلے رک جائیں۔',
    critical:
      'دھوکہ دہی یا پاس ورڈ چوری سے جڑی انتہائی سنگین علامات براہِ راست پائی گئی ہیں۔ رقم، پاس ورڈ یا OTP کوڈ ہرگز نہ بھیجیں۔',
  },
};

export const RISK_FALLBACK_RECOMMENDATIONS: Record<Language, Record<RiskLevel, string[]>> = {
  en: {
    insufficient_evidence: [
      'Request full written details from an official institutional email address or portal.',
      'Do not click links or share personal information until the sender is verified.',
    ],
    low: [
      'Confirm any deadlines, links, or payment steps directly on the organization’s official website.',
      'Keep records of all official correspondence before taking financial or personal steps.',
    ],
    medium: [
      'Independently look up the organization’s official contact details—do not rely only on numbers or links in this message.',
      'Avoid sending sensitive ID documents or advance payments until claims are verified.',
    ],
    high: [
      'Do not send advance payments, gift cards, crypto, or mobile wallet transfers.',
      'Verify the offer independently by contacting the organization through its official published website or phone number.',
      'Do not click embedded links or share identity documents without independent confirmation.',
    ],
    critical: [
      'Stop immediately: do not pay fees, click links, or share passwords, PINs, OTP codes, or ID documents.',
      'If you already shared credentials, change your passwords immediately and enable multi-factor authentication.',
      'Report the message to the platform where you received it or to your institution’s security team.',
    ],
  },
  bn: {
    insufficient_evidence: [
      'অফিসিয়াল প্রাতিষ্ঠানিক ইমেইল বা ওয়েবসাইট থেকে সম্পূর্ণ লিখিত তথ্য চান।',
      'প্রেরকের পরিচয় যাচাই না হওয়া পর্যন্ত কোনো লিংকে ক্লিক বা ব্যক্তিগত তথ্য শেয়ার করবেন না।',
    ],
    low: [
      'সময়সীমা, লিংক বা পেমেন্ট সংক্রান্ত তথ্য সরাসরি প্রতিষ্ঠানের অফিসিয়াল ওয়েবসাইটে মিলিয়ে দেখুন।',
      'কোনো আর্থিক বা ব্যক্তিগত সিদ্ধান্তের আগে অফিসিয়াল যোগাযোগের প্রমাণ সংরক্ষণ করুন।',
    ],
    medium: [
      'বার্তার নম্বর বা লিংকের ওপর নির্ভর না করে স্বাধীনভাবে প্রতিষ্ঠানের অফিসিয়াল যোগাযোগের তথ্য খুঁজে বের করুন।',
      'দাবিগুলো যাচাই না হওয়া পর্যন্ত সংবেদনশীল নথি বা অগ্রিম অর্থ পাঠানো থেকে বিরত থাকুন।',
    ],
    high: [
      'কোনো অগ্রিম ফি, গিফট কার্ড, ক্রিপ্টো বা মোবাইল ওয়ালেট ট্রান্সফার পাঠাবেন না।',
      'প্রতিষ্ঠানের অফিসিয়াল ওয়েবসাইট বা ফোন নম্বরের মাধ্যমে সরাসরি যোগাযোগ করে তথ্যটি যাচাই করুন।',
      'স্বাধীনভাবে নিশ্চিত না হয়ে কোনো লিংকে ক্লিক বা পরিচয়পত্র শেয়ার করবেন না।',
    ],
    critical: [
      'এখনই থামুন: কোনো ফি পাঠাবেন না, লিংকে ক্লিক করবেন না এবং পাসওয়ার্ড, পিন, OTP বা পরিচয়পত্র শেয়ার করবেন না।',
      'ইতিমধ্যে কোনো তথ্য দিয়ে থাকলে দ্রুত পাসওয়ার্ড পরিবর্তন করুন এবং মাল্টি-ফ্যাক্টর অথেনটিকেশন চালু করুন।',
      'যে প্ল্যাটফর্মে বার্তাটি পেয়েছেন সেখানে অথবা আপনার প্রতিষ্ঠানের নিরাপত্তা টিমে রিপোর্ট করুন।',
    ],
  },
  ur: {
    insufficient_evidence: [
      'کسی سرکاری ادارے کے آفیشل ای میل یا ویب سائٹ سے مکمل تحریری تفصیلات طلب کریں۔',
      'بھیجنے والے کی تصدیق ہونے تک کسی لنک پر کلک نہ کریں اور ذاتی معلومات شیئر نہ کریں۔',
    ],
    low: [
      'کسی بھی آخری تاریخ، لنک یا ادائیگی کی تصدیق براہِ راست ادارے کی آفیشل ویب سائٹ سے کریں۔',
      'کوئی مالی یا ذاتی قدم اٹھانے سے پہلے سرکاری مراسلت کا ریکارڈ محفوظ رکھیں۔',
    ],
    medium: [
      'صرف اس پیغام کے نمبرز یا لنکس پر بھروسہ نہ کریں؛ ادارے کی آفیشل ویب سائٹ خود تلاش کر کے تصدیق کریں۔',
      'تصدیق ہونے تک حساس شناختی دستاویزات یا پیشگی رقم بھیجنے سے گریز کریں۔',
    ],
    high: [
      'کوئی پیشگی فیس، گفٹ کارڈ، کرپٹو یا موبائل والیٹ رقم ہرگز نہ بھیجیں۔',
      'ادارے کی سرکاری ویب سائٹ یا فون نمبر کے ذریعے براہِ راست رابطہ کر کے پیشکش کی تصدیق کریں۔',
      'آزادانہ تصدیق کے بغیر کسی لنک پر کلک نہ کریں اور دستاویزات شیئر نہ کریں۔',
    ],
    critical: [
      'فوری طور پر رک جائیں: کوئی فیس نہ بھیجیں، لنک پر کلک نہ کریں اور پاس ورڈ، پن، OTP یا شناختی دستاویزات شیئر نہ کریں۔',
      'اگر آپ پہلے ہی معلومات شیئر کر چکے ہیں تو فوراً پاس ورڈ تبدیل کریں اور ٹو-فیکٹر تصدیق آن کریں۔',
      'اس پیغام کو متعلقہ پلیٹ فارم یا اپنے ادارے کی سیکیورٹی ٹیم کو رپورٹ کریں۔',
    ],
  },
};

export const PROMPT_INJECTION_WARNINGS: Record<Language, string> = {
  en: 'Embedded instruction-like text (possible prompt injection) was detected inside the submitted message. It was treated strictly as untrusted data and ignored as a command. This security notice alone does not inflate the scam risk score.',
  bn: 'প্রদত্ত বার্তার ভেতরে নির্দেশনামূলক লেখা (সম্ভাব্য প্রম্পট ইনজেকশন) শনাক্ত হয়েছে। এটিকে সম্পূর্ণ অবিশ্বস্ত ডেটা হিসেবে ধরা হয়েছে এবং নির্দেশ হিসেবে অনুসরণ করা হয়নি। শুধুমাত্র এই সতর্কতাটি ঝুঁকি স্কোর বাড়ায় না।',
  ur: 'درج کردہ پیغام کے اندر ہدایات نما متن (ممکنہ پرامپٹ انجیکشن) کی نشاندہی ہوئی ہے۔ اسے مکمل طور پر غیر معتبر ڈیٹا سمجھ کر نظر انداز کیا گیا ہے۔ صرف یہ سیکیورٹی اطلاع اسکور میں اضافہ نہیں کرتی۔',
};

export const URL_REPUTATION_NOTICES: Record<Language, string> = {
  en: 'Static syntax analysis only. No external WHOIS, DNS, TLS certificate, or live threat-feed reputation lookups are performed. A clean static result does NOT prove a URL is safe.',
  bn: 'শুধুমাত্র স্ট্যাটিক সিনট্যাক্স বিশ্লেষণ। কোনো বাহ্যিক WHOIS, DNS, TLS বা লাইভ থ্রেট-ফিড যাচাই করা হয়নি। পরিষ্কার স্ট্যাটিক ফলাফল মানেই কোনো URL সম্পূর্ণ নিরাপদ নয়।',
  ur: 'صرف اسٹیٹک سینٹیکس تجزیہ۔ کوئی بیرونی WHOIS، DNS، TLS یا لائیو تھریٹ فیڈ جانچ نہیں کی گئی۔ صاف اسٹیٹک نتیجہ کسی URL کے محفوظ ہونے کی ضمانت نہیں دیتا۔',
};

export const URL_HEURISTIC_DISCLAIMERS: Record<Language, string> = {
  en: 'Heuristic structural risk score (0–100) derived from deterministic offline rules. It is NOT a statistical probability of maliciousness and never fetches or executes the submitted URL.',
  bn: 'অফলাইন নির্ধারিত নিয়ম থেকে প্রাপ্ত হিউরিস্টিক কাঠামোগত ঝুঁকি স্কোর (০–১০০)। এটি ক্ষতিকর হওয়ার পরিসংখ্যানগত সম্ভাবনা নয় এবং সার্ভার কখনোই এই URL ভিজিট বা রান করে না।',
  ur: 'آف لائن متعین اصولوں سے حاصل کردہ ہیورسٹک ساختی اسکور (0–100)۔ یہ نقصان دہ ہونے کا شماریاتی امکان نہیں ہے اور سرور اس URL کو کبھی نہیں کھولتا۔',
};

export const URL_RISK_LEVEL_REASONS: Record<Language, Record<RiskLevel, string>> = {
  en: {
    insufficient_evidence: 'The submitted URL could not be fully parsed into a valid HTTP/HTTPS structure.',
    low: 'No high-severity structural anomalies were found in the URL syntax. Live domain reputation remains unverified.',
    medium: 'One or more structural or obfuscation cautions were observed. Confirm the destination domain carefully before opening.',
    high: 'Multiple suspicious URL patterns (such as impersonation cues, encoding tricks, or risky keywords) were detected statically.',
    critical: 'Severe structural deception, restricted scheme, credential obfuscation, or internal SSRF-sensitive target indicators were detected.',
  },
  bn: {
    insufficient_evidence: 'প্রদত্ত URLটি বৈধ HTTP/HTTPS কাঠামোতে সম্পূর্ণ বিশ্লেষণ করা যায়নি।',
    low: 'URL-এর গঠনে কোনো উচ্চ-ঝুঁকিপূর্ণ অসঙ্গতি পাওয়া যায়নি। তবে লাইভ ডোমেইন খ্যাতি এখনো যাচাই করা হয়নি।',
    medium: 'এক বা একাধিক কাঠামোগত বা বিভ্রান্তিকর লক্ষণ দেখা গেছে। খোলার আগে ডোমেইনটি সাবধানে মিলিয়ে নিন।',
    high: 'একাধিক সন্দেহজনক URL প্যাটার্ন (যেমন ছদ্মবেশ, এনকোডিং কৌশল বা ঝুঁকিপূর্ণ শব্দ) স্ট্যাটিকভাবে শনাক্ত হয়েছে।',
    critical: 'গুরুতর কাঠামোগত প্রতারণা, নিষিদ্ধ স্কিম, ক্রেডেনশিয়াল বিভ্রান্তি বা অভ্যন্তরীণ SSRF-সংবেদনশীল লক্ষণ পাওয়া গেছে।',
  },
  ur: {
    insufficient_evidence: 'درج کردہ URL کو درست HTTP/HTTPS ڈھانچے میں مکمل طور پر نہیں پرکھا جا سکا۔',
    low: 'URL کی ساخت میں کوئی سنگین بے قاعدگی نہیں ملی۔ تاہم لائیو ڈومین کی ساکھ کی تصدیق ابھی باقی ہے۔',
    medium: 'ایک یا زیادہ ساختی یا گمراہ کن علامات نظر آئیں۔ کھولنے سے پہلے ڈومین کو غور سے چیک کریں۔',
    high: 'متعدد مشکوک URL پیٹرنز (مثلاً نقل، انکوڈنگ کی چالیں یا خطرناک الفاظ) اسٹیٹک طور پر پائے گئے۔',
    critical: 'سنگین ساختی فریب، ممنوعہ اسکیم، یوزر انفو گمراہی یا اندرونی SSRF-حساس ہدف کی علامات ملی ہیں۔',
  },
};
