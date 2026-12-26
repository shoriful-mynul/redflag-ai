import type { Language } from '../../shared/types.ts';

export interface SafetyTopic {
  id: string;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  warningSigns: Record<Language, string[]>;
  checklist: Record<Language, string[]>;
}

export const SAFETY_TOPICS: SafetyTopic[] = [
  {
    id: 'scholarship-fraud',
    title: {
      en: 'Scholarship Fraud',
      bn: 'স্কলারশিপ প্রতারণা',
      ur: 'اسکالرشپ دھوکہ دہی',
    },
    summary: {
      en: 'Scammers target students with guaranteed funding offers that demand upfront fees, documents, or secrecy.',
      bn: 'প্রতারকরা নিশ্চিত বৃত্তির লোভ দেখিয়ে শিক্ষার্থীদের কাছ থেকে অগ্রিম ফি, পাসপোর্ট বা গোপনীয়তা দাবি করে।',
      ur: 'دھوکہ باز طلبہ کو یقینی وظائف کا لالچ دے کر پیشگی فیس، دستاویزات یا رازداری کا مطالبہ کرتے ہیں۔',
    },
    warningSigns: {
      en: [
        'Requests an unexpected release, seat-lock, visa, or refundable "processing" fee outside an official institutional portal.',
        'Claims you won or were selected without submitting an application or interview.',
        'Uses free webmail (@gmail.com) or WhatsApp instead of an official .edu / .org domain.',
        'Pushes you to pay quickly or keep the award secret from your university.',
      ],
      bn: [
        'অফিসিয়াল প্রাতিষ্ঠানিক পোর্টালের বাইরে অপ্রত্যাশিত সিট বুকিং, ভিসা বা ফেরতযোগ্য "প্রসেসিং" ফি দাবি করে।',
        'আবেদন বা ইন্টারভিউ ছাড়াই নির্বাচিত হওয়ার দাবি করে।',
        'অফিসিয়াল .edu বা .org ডোমেইনের বদলে Gmail বা WhatsApp ব্যবহার করে।',
        'দ্রুত টাকা পাঠাতে বা বিশ্ববিদ্যালয়কে না জানাতে চাপ দেয়।',
      ],
      ur: [
        'آفیشل ادارہ جاتی پورٹل سے باہر غیر متوقع سیٹ بُکنگ، ویزا یا قابلِ واپسی "پروسیسنگ" فیس مانگی جاتی ہے۔',
        'درخواست یا انٹرویو دیے بغیر منتخب ہونے کا دعویٰ کیا جاتا ہے۔',
        'سرکاری ڈومین کے بجائے Gmail یا WhatsApp پر رابطہ کیا جاتا ہے۔',
        'فوری ادائیگی کرنے یا یونیورسٹی سے بات چھپانے پر زور دیا جاتا ہے۔',
      ],
    },
    checklist: {
      en: [
        'Search the scholarship name independently and open only its official portal.',
        'Distinguish published university application fees on official portals from suspicious release fees or personal-wallet/crypto requests.',
        'Check the sender email domain carefully for misspelled or extra words.',
        'Ask your university financial aid office before sharing passport scans.',
      ],
      bn: [
        'স্কলারশিপের নাম নিজে সার্চ করে কেবল অফিসিয়াল ওয়েবসাইট খুলুন।',
        'অফিসিয়াল পোর্টালে প্রকাশিত সাধারণ আবেদন ফিকে সন্দেহজনক রিলিজ ফি বা ব্যক্তিগত ওয়ালেট/ক্রিপ্টো দাবির থেকে আলাদা করে দেখুন।',
        'প্রেরকের ইমেইল ডোমেইনের বানান সাবধানে মিলিয়ে দেখুন।',
        'পাসপোর্ট স্ক্যান পাঠানোর আগে বিশ্ববিদ্যালয়ের আর্থিক সহায়তা অফিসে জিজ্ঞাসা করুন।',
      ],
      ur: [
        'اسکالرشپ کا نام خود تلاش کریں اور صرف سرکاری ویب سائٹ کھولیں۔',
        'آفیشل پورٹل پر شائع شدہ عام درخواست فیس اور مشکوک ریلیز فیس یا ذاتی والیٹ/کرپٹو مطالبات میں فرق کریں۔',
        'بھیجنے والے کے ای میل ڈومین کے ہجے غور سے چیک کریں۔',
        'پاسپورٹ اسکین بھیجنے سے پہلے اپنی یونیورسٹی آفس سے مشورہ کریں۔',
      ],
    },
  },
  {
    id: 'fake-internships',
    title: {
      en: 'Fake Internships & Job Scams',
      bn: 'ভুয়া ইন্টার্নশিপ ও চাকরি',
      ur: 'جعلی انٹرن شپ اور ملازمت',
    },
    summary: {
      en: 'Fraudulent recruiters lure applicants with effortless high pay and then charge for equipment, kits, or training.',
      bn: 'প্রতারক নিয়োগদাতারা অল্প কাজে উচ্চ বেতনের লোভ দেখিয়ে ল্যাপটপ, কিট বা প্রশিক্ষণের জন্য অগ্রিম টাকা চায়।',
      ur: 'جعلی بھرتی کنندگان آسان کام پر زیادہ تنخواہ کا جھانسہ دے کر لیپ ٹاپ یا ٹریننگ فیس وصول کرتے ہیں۔',
    },
    warningSigns: {
      en: [
        'Instant job offer after a short chat message with no technical or HR interview.',
        'Unrealistic pay for minimal copy-paste or review tasks.',
        'Upfront deposit for a laptop, starter kit, certificate, or onboarding software.',
        'Recruiter refuses to communicate through a verified corporate email address.',
      ],
      bn: [
        'কোনো ইন্টারভিউ ছাড়াই সামান্য চ্যাটেই তাৎক্ষণিক অফার লেটার।',
        'সহজ কপি-পেস্ট বা রিভিউ কাজের জন্য অস্বাভাবিক বেশি বেতন।',
        'ল্যাপটপ, স্টার্টার কিট বা সনদের জন্য অগ্রিম জামানত দাবি।',
        'কোম্পানির অফিসিয়াল ইমেইলে যোগাযোগ করতে অস্বীকৃতি জানানো।',
      ],
      ur: [
        'بغیر کسی انٹرویو کے صرف مختصر چیٹ پر فوری آفر لیٹر ملنا۔',
        'سادہ کاپی پیسٹ کام کے بدلے غیر معمولی تنخواہ کا وعدہ۔',
        'لیپ ٹاپ، کٹ یا ٹریننگ کے نام پر پیشگی سیکیورٹی فیس مانگنا۔',
        'آفیشل کمپنی ای میل سے رابطہ کرنے سے انکار کرنا۔',
      ],
    },
    checklist: {
      en: [
        'Verify the open role directly on the company’s official careers page.',
        'Confirm the recruiter’s email domain matches the company website.',
        'Never buy gift cards or pay deposits to receive work equipment.',
        'Check independent reviews and look for identical copy-pasted scam wording.',
      ],
      bn: [
        'কোম্পানির অফিসিয়াল ক্যারিয়ার পেজে পদটির অস্তিত্ব যাচাই করুন।',
        'রিক্রুটারের ইমেইল ডোমেইন কোম্পানির ওয়েবসাইটের সাথে মেলে কি না দেখুন।',
        'কাজের সরঞ্জামের জন্য কখনো গিফট কার্ড বা জামানত দেবেন না।',
        'অনলাইনে স্বাধীন রিভিউ ও একই ধরনের সতর্কবার্তা খুঁজে দেখুন।',
      ],
      ur: [
        'کمپنی کے آفیشل کیریئرز پیج پر اس ملازمت کی موجودگی چیک کریں۔',
        'تصدیق کریں کہ ریکروٹر کا ای میل ڈومین کمپنی کی ویب سائٹ سے مطابقت رکھتا ہے۔',
        'آلات یا لیپ ٹاپ کے لیے کبھی گفٹ کارڈ یا ڈپازٹ نہ دیں۔',
        'آن لائن آزادانہ جائزے اور سابقہ رپورٹس تلاش کریں۔',
      ],
    },
  },
  {
    id: 'phishing',
    title: {
      en: 'Phishing & Lookalike Links',
      bn: 'ফিশিং ও নকল লিংক',
      ur: 'فشنگ اور جعلی لنکس',
    },
    summary: {
      en: 'Attackers imitate trusted institutions with urgent warnings to steal logins, OTPs, or payment cards.',
      bn: 'হামলাকারীরা বিশ্বস্ত প্রতিষ্ঠানের ছদ্মবেশে জরুরি সতর্কবার্তা পাঠিয়ে পাসওয়ার্ড, OTP বা কার্ড তথ্য চুরি করে।',
      ur: 'حملہ آور قابلِ اعتماد اداروں کا روپ دھار کر پاس ورڈ، OTP یا کارڈ کی معلومات چرا لیتے ہیں۔',
    },
    warningSigns: {
      en: [
        'Account suspension threats with tight 1–24 hour deadlines.',
        'Misspelled domains, character swaps (0 for o), or brand names inside subdomains.',
        'Shortened links hiding the real destination in an official-sounding alert.',
        'Direct request to enter a password or 6-digit OTP code from an SMS link.',
      ],
      bn: [
        '১–২৪ ঘণ্টার মধ্যে অ্যাকাউন্ট বন্ধের হুমকি।',
        'ভুল বানানের ডোমেইন, অক্ষর বদল (o-এর বদলে 0) বা সাবডোমেইনে পরিচিত ব্র্যান্ড।',
        'জরুরি বার্তায় আসল গন্তব্য লুকানো শর্ট লিংক।',
        'SMS লিংকের মাধ্যমে পাসওয়ার্ড বা ৬-সংখ্যার OTP কোড চাওয়া।',
      ],
      ur: [
        '1 تا 24 گھنٹوں میں اکاؤنٹ بند ہونے کی دھمکی۔',
        'غلط ہجے والے ڈومین، حروف کی تبدیلی (0 بمقابلہ o) یا سب ڈومین میں برانڈ کا نام۔',
        'اہم الرٹ میں اصل منزل چھپانے والے مختصر لنکس۔',
        'لنک کے ذریعے پاس ورڈ یا 6 ہندسوں کا OTP مانگنا۔',
      ],
    },
    checklist: {
      en: [
        'Never click login links inside urgent messages—open your bookmark or type the address.',
        'Read the registered domain immediately before the first "/" in the URL.',
        'Inspect suspicious links statically in RedFlag AI URL Intelligence first.',
        'Remember: the HTTPS padlock only encrypts traffic; phishing sites use HTTPS too.',
      ],
      bn: [
        'জরুরি বার্তার লগইন লিংকে ক্লিক না করে নিজে ওয়েবসাইটের ঠিকানা টাইপ করুন।',
        'URL-এর প্রথম "/" চিহ্নের ঠিক আগের নিবন্ধিত ডোমেইনটি পড়ুন।',
        'সন্দেহজনক লিংক আগে RedFlag AI URL ইন্টেলিজেন্সে পরীক্ষা করুন।',
        'মনে রাখুন: HTTPS কেবল এনক্রিপশন দেয়, এটি নিরাপত্তা প্রমাণ করে না।',
      ],
      ur: [
        'فوری پیغام کے لاگ ان لنک پر کلک نہ کریں؛ خود درست پتہ ٹائپ کریں۔',
        'URL میں پہلی "/" سے فوراً پہلے موجود رجسٹرڈ ڈومین کو غور سے پڑھیں۔',
        'پہلے RedFlag AI کے URL چیک ٹول میں لنک کی ساخت جانچیں۔',
        'یاد رکھیں: HTTPS صرف ڈیٹا محفوظ منتقل کرتا ہے، یہ سائٹ کے اصلی ہونے کا ثبوت نہیں۔',
      ],
    },
  },
  {
    id: 'advance-fee',
    title: {
      en: 'Advance Fee Fraud',
      bn: 'অগ্রিম ফি প্রতারণা',
      ur: 'پیشگی فیس دھوکہ دہی',
    },
    summary: {
      en: 'Victims are promised a larger payout, prize, grant, or refund after sending a smaller upfront fee.',
      bn: 'বড় পুরস্কার, অনুদান বা অর্থ ফেরতের আশ্বাস দিয়ে আগে ছোট একটি ফি দিতে বলা হয়।',
      ur: 'بڑی رقم، انعام یا گرانٹ کے وعدے کے بدلے پہلے ایک چھوٹی پیشگی فیس طلب کی جاتی ہے۔',
    },
    warningSigns: {
      en: [
        'Payments requested through irreversible channels (crypto, gift cards, wire).',
        'New unexpected fees keep appearing right before a promised payout.',
        'Claimed prizes or inheritances require "tax" or "clearance" before release.',
      ],
      bn: [
        'অফেরতযোগ্য মাধ্যমে (ক্রিপ্টো, গিফট কার্ড, ওয়্যার) টাকা চাওয়া।',
        'প্রতিশ্রুত অর্থ পাওয়ার ঠিক আগেই নতুন নতুন ফি দাবি করা।',
        'পুরস্কার ছাড়ের আগে ট্যাক্স বা ক্লিয়ারেন্স ফি চাওয়া।',
      ],
      ur: [
        'ناقابلِ واپسی ذرائع (کرپٹو، گفٹ کارڈ، وائر) سے ادائیگی مانگنا۔',
        'رقم جاری ہونے سے عین پہلے نئی نئی فیسیں سامنے آنا۔',
        'انعام یا گرانٹ سے پہلے ٹیکس یا کلیئرنس فیس کا مطالبہ۔',
      ],
    },
    checklist: {
      en: [
        'Stop sending money immediately if one fee leads to another.',
        'Verify whether any legitimate program ever collects release fees via gift cards or crypto.',
        'Save all receipts and chat logs before reporting the incident.',
      ],
      bn: [
        'একটি ফির পর আরেকটি ফি চাইলে সঙ্গে সঙ্গে টাকা পাঠানো বন্ধ করুন।',
        'কোনো বৈধ প্রতিষ্ঠান গিফট কার্ড বা ক্রিপ্টোতে ফি নেয় না—এটি মনে রাখুন।',
        'রিপোর্ট করার আগে সব রসিদ ও চ্যাট স্ক্রিনশট সংরক্ষণ করুন।',
      ],
      ur: [
        'اگر ایک فیس کے بعد دوسری فیس مانگی جائے تو فوراً ادائیگی روک دیں۔',
        'یاد رکھیں کوئی قانونی ادارہ گفٹ کارڈ یا کرپٹو میں ریلیز فیس نہیں لیتا۔',
        'رپورٹ درج کرانے سے پہلے تمام رسیدیں اور پیغامات محفوظ رکھیں۔',
      ],
    },
  },
  {
    id: 'identity-theft',
    title: {
      en: 'Identity Theft',
      bn: 'পরিচয় চুরি',
      ur: 'شناخت کی چوری',
    },
    summary: {
      en: 'Collecting passport scans, national IDs, or bank statements prematurely enables impersonation and financial fraud.',
      bn: 'অকালে পাসপোর্ট, জাতীয় পরিচয়পত্র বা ব্যাংক স্টেটমেন্ট সংগ্রহ করে প্রতারকরা আপনার নামে জালিয়াতি করতে পারে।',
      ur: 'وقت سے پہلے پاسپورٹ، شناختی کارڈ یا بینک اسٹیٹمنٹ جمع کر کے مالی فراڈ کیا جا سکتا ہے۔',
    },
    warningSigns: {
      en: [
        'High-sensitivity ID scans requested over WhatsApp, Telegram, or personal email.',
        'Asking for both front/back of ID plus a selfie holding it before verification.',
        'Requests for bank routing/account numbers during an unverified screening stage.',
      ],
      bn: [
        'WhatsApp, Telegram বা ব্যক্তিগত ইমেইলে সংবেদনশীল পরিচয়পত্রের ছবি চাওয়া।',
        'যাচাইয়ের আগেই পরিচয়পত্রের উভয় পাশ ও হাতে ধরে সেলফি চাওয়া।',
        'প্রাথমিক পর্যায়েই ব্যাংক অ্যাকাউন্ট নম্বর দাবি করা।',
      ],
      ur: [
        'واٹس ایپ، ٹیلی گرام یا ذاتی ای میل پر حساس شناختی دستاویزات مانگنا۔',
        'تصدیق سے پہلے شناختی کارڈ کے دونوں رخ اور سیلفی کا مطالبہ۔',
        'ابتدائی مرحلے میں ہی بینک اکاؤنٹ نمبر پوچھنا۔',
      ],
    },
    checklist: {
      en: [
        'Share sensitive IDs only inside verified, encrypted official application portals.',
        'Ask why each document is needed and how it will be stored or deleted.',
        'Watermark shared ID copies with the recipient name and date when required.',
      ],
      bn: [
        'কেবল যাচাইকৃত ও এনক্রিপ্টেড অফিসিয়াল পোর্টালে সংবেদনশীল নথি দিন।',
        'কোন নথি কেন দরকার এবং কীভাবে সংরক্ষিত হবে তা জিজ্ঞাসা করুন।',
        'প্রয়োজনে কপিতে প্রাপকের নাম ও তারিখসহ ওয়াটারমার্ক দিন।',
      ],
      ur: [
        'حساس دستاویزات صرف مصدقہ اور آفیشل پورٹل پر ہی اپ لوڈ کریں۔',
        'دریافت کریں کہ ہر دستاویز کیوں درکار ہے اور کیسے محفوظ رکھی جائے گی۔',
        'ضرورت پڑنے پر کاپی پر تاریخ اور ادارے کے نام کا واٹر مارک لگائیں۔',
      ],
    },
  },
  {
    id: 'social-engineering',
    title: {
      en: 'Social Engineering',
      bn: 'সোশ্যাল ইঞ্জিনিয়ারিং',
      ur: 'سوشل انجینئرنگ',
    },
    summary: {
      en: 'Psychological tactics like fear, authority, flattery, and secrecy push people to skip normal verification.',
      bn: 'ভয়, কর্তৃত্বের দাবি, প্রশংসা ও গোপনীয়তার চাপ দিয়ে মানুষকে স্বাভাবিক যাচাই এড়িয়ে যেতে বাধ্য করা হয়।',
      ur: 'خوف، اختیار کے دعوے، خوشامد اور رازداری کے ذریعے انسان کو سوچنے سمجھنے سے روکا جاتا ہے۔',
    },
    warningSigns: {
      en: [
        'Strong insistence on secrecy ("do not tell family, advisor, or bank staff").',
        'Emotional panic claiming legal trouble, arrest, or missed once-in-a-lifetime rewards.',
        'Refusal to allow time to verify or speak by an independently found phone number.',
      ],
      bn: [
        'গোপন রাখার জোরালো চাপ (পরিবার, শিক্ষক বা ব্যাংককে বলবেন না)।',
        'আইনি ঝামেলা বা বড় সুযোগ হারানোর আতঙ্ক তৈরি করা।',
        'স্বাধীনভাবে ফোন করে যাচাই করার সময় দিতে অস্বীকৃতি জানানো।',
      ],
      ur: [
        'خاندان، استاد یا بینک عملے سے بات چھپانے پر شدید اصرار۔',
        'قانونی کارروائی یا موقع ضائع ہونے کا خوف پھیلانا۔',
        'آزادانہ تصدیق یا مشورے کے لیے وقت دینے سے انکار کرنا۔',
      ],
    },
    checklist: {
      en: [
        'Pause whenever a message makes you feel rushed, panicked, or excited.',
        'Verify with a trusted friend, advisor, or family member before acting.',
        'Call back only using an official number from the organization’s website.',
      ],
      bn: [
        'যেকোনো বার্তা আতঙ্ক বা তাড়াহুড়ো তৈরি করলে আগে কিছুক্ষণ থামুন।',
        'সিদ্ধান্তের আগে বিশ্বস্ত বন্ধু, শিক্ষক বা পরিবারের সদস্যের সাথে আলোচনা করুন।',
        'কেবল প্রতিষ্ঠানের অফিসিয়াল ওয়েবসাইট থেকে পাওয়া নম্বরে কল ব্যাক করুন।',
      ],
      ur: [
        'جب بھی کوئی پیغام گھبراہٹ یا جلد بازی پیدا کرے، چند لمحے رک جائیں۔',
        'عمل کرنے سے پہلے کسی قابلِ اعتماد دوست، استاد یا گھر والے سے مشورہ کریں۔',
        'ہمیشہ ادارے کی آفیشل ویب سائٹ سے نمبر لے کر دوبارہ رابطہ کریں۔',
      ],
    },
  },
  {
    id: 'account-safety',
    title: {
      en: 'Password & Account Safety',
      bn: 'পাসওয়ার্ড ও অ্যাকাউন্ট নিরাপত্তা',
      ur: 'پاس ورڈ اور اکاؤنٹ کی حفاظت',
    },
    summary: {
      en: 'Strong unique passwords and phishing-resistant MFA stop most account takeovers even after a leak.',
      bn: 'শক্তিশালী আলাদা পাসওয়ার্ড ও মাল্টি-ফ্যাক্টর অথেনটিকেশন বেশিরভাগ অ্যাকাউন্ট হ্যাকিং প্রতিরোধ করে।',
      ur: 'مضبوط منفرد پاس ورڈز اور ٹو-فیکٹر تصدیق زیادہ تر اکاؤنٹ ہیکنگ کو روک دیتی ہے۔',
    },
    warningSigns: {
      en: [
        'Reusing the same password across email, banking, university, and social accounts.',
        'Unexpected password reset or MFA prompts you did not initiate.',
        'Sharing one-time verification codes (OTP) over chat or phone.',
      ],
      bn: [
        'ইমেইল, ব্যাংক, বিশ্ববিদ্যালয় ও সোশ্যাল মিডিয়ায় একই পাসওয়ার্ড ব্যবহার করা।',
        'নিজে চেষ্টা না করেই হঠাৎ পাসওয়ার্ড রিসেট বা MFA অনুমোদনের নোটিফিকেশন আসা।',
        'চ্যাট বা ফোনে ওয়ান-টাইম কোড (OTP) শেয়ার করা।',
      ],
      ur: [
        'ای میل، بینک اور سوشل میڈیا پر ایک ہی پاس ورڈ کا استعمال۔',
        'اپنی مرضی کے بغیر پاس ورڈ ری سیٹ یا MFA الرٹ موصول ہونا۔',
        'چیٹ یا فون کال پر ون ٹائم کوڈ (OTP) کسی کو بتانا۔',
      ],
    },
    checklist: {
      en: [
        'Use a password manager to create unique 14+ character passwords for key accounts.',
        'Enable app-based MFA or passkeys on email, banking, and academic accounts.',
        'If you clicked a phishing link, change your password immediately and revoke active sessions.',
      ],
      bn: [
        'গুরুত্বপূর্ণ অ্যাকাউন্টে পাসওয়ার্ড ম্যানেজার দিয়ে আলাদা ও শক্তিশালী পাসওয়ার্ড ব্যবহার করুন।',
        'ইমেইল, ব্যাংক ও শিক্ষা অ্যাকাউন্টে অ্যাপ-ভিত্তিক MFA বা পাসকি চালু করুন।',
        'ফিশিং লিংকে ক্লিক করে থাকলে দ্রুত পাসওয়ার্ড বদলান ও সেশন লগআউট করুন।',
      ],
      ur: [
        'اہم اکاؤنٹس کے لیے پاس ورڈ مینیجر کے ذریعے منفرد اور مضبوط پاس ورڈ بنائیں۔',
        'ای میل، بینک اور یونیورسٹی اکاؤنٹس پر MFA یا پاس کی فعال کریں۔',
        'فشنگ لنک کھل جانے کی صورت میں فوراً پاس ورڈ تبدیل کریں اور سیشن بند کریں۔',
      ],
    },
  },
];
