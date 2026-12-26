import type { ContentCategory, Language } from '../../shared/types.ts';

export interface DemoCase {
  id: string;
  category: ContentCategory;
  label: Record<Language, string>;
  description: Record<Language, string>;
  text: Record<Language, string>;
}

export const DEMO_CASES: DemoCase[] = [
  {
    id: 'scholarship-fraud',
    category: 'scholarship',
    label: {
      en: 'Suspicious Scholarship Offer',
      bn: 'সন্দেহজনক স্কলারশিপ অফার',
      ur: 'مشکوک اسکالرشپ پیشکش',
    },
    description: {
      en: 'Fictional award notice combining advance crypto fees, urgency, and personal webmail.',
      bn: 'অগ্রিম ক্রিপ্টো ফি, তাড়াহুড়ো ও ব্যক্তিগত ইমেইলসহ কাল্পনিক স্কলারশিপ বার্তা।',
      ur: 'پیشگی کرپٹو فیس، جلد بازی اور ذاتی ای میل پر مبنی فرضی اسکالرشپ نوٹس۔',
    },
    text: {
      en: `CONGRATULATIONS! You have been selected for the Global Merit Future Leaders Scholarship 2027 (Full Tuition + $2,500 monthly stipend).

No interview is required because your profile was randomly shortlisted from our international student directory. To lock your seat before the allocation expires in 6 hours, you must immediately pay a refundable $185 administrative processing fee via USDT (TRC-20) or gift card.

Send your passport scan, national ID, and payment receipt ONLY to: awards.desk.official2027@gmail.com or WhatsApp +1-555-019-4821. Do not tell your university advisor until your seat code is issued.

Claim portal: http://fulbright-verify-award.xyz/release-fee?token=77a9`,
      bn: `অভিনন্দন! আপনি গ্লোবাল মেরিট ফিউচার লিডার্স স্কলারশিপ ২০২৭-এর জন্য নির্বাচিত হয়েছেন (সম্পূর্ণ টিউশন ফি + মাসে ২,৫০০ ডলার বৃত্তি)।

কোনো ইন্টারভিউ লাগবে না। আপনার আসনটি নিশ্চিত করতে আগামী ৬ ঘণ্টার মধ্যে ফেরতযোগ্য ১৮৫ ডলার প্রসেসিং ফি USDT (TRC-20) অথবা ব্যক্তিগত bKash নম্বরে পাঠান।

আপনার পাসপোর্টের স্ক্যান, NID এবং পেমেন্টের স্ক্রিনশট কেবল awards.desk.official2027@gmail.com অথবা WhatsApp +1-555-019-4821 নম্বরে পাঠান। আসন নিশ্চিত না হওয়া পর্যন্ত আপনার বিশ্ববিদ্যালয়ে কাউকে জানাবেন না।

ক্লেম লিংক: http://fulbright-verify-award.xyz/release-fee?token=77a9`,
      ur: `مبارک ہو! آپ کو گلوبل میرٹ فیوچر لیڈرز اسکالرشپ 2027 کے لیے منتخب کر لیا گیا ہے (مکمل ٹیوشن فیس + ماہانہ 2,500 ڈالر وظیفہ)۔

کوئی انٹرویو درکار نہیں۔ اپنی سیٹ محفوظ کرنے کے لیے اگلے 6 گھنٹوں کے اندر 185 ڈالر کی قابلِ واپسی پروسیسنگ فیس USDT یا ذاتی موبائل والیٹ کے ذریعے فوری ادا کریں۔

اپنے پاسپورٹ کا اسکین، شناختی کارڈ اور ادائیگی کی رسید صرف awards.desk.official2027@gmail.com یا WhatsApp +1-555-019-4821 پر بھیجیں۔ تصدیق ہونے سے پہلے اپنی یونیورسٹی میں کسی کو نہ بتائیں۔

لنک: http://fulbright-verify-award.xyz/release-fee?token=77a9`,
    },
  },
  {
    id: 'fake-internship',
    category: 'internship_job',
    label: {
      en: 'Fake Internship Advertisement',
      bn: 'ভুয়া ইন্টার্নশিপ বিজ্ঞপ্তি',
      ur: 'جعلی انٹرن شپ اشتہار',
    },
    description: {
      en: 'Fictional remote offer promising unrealistic pay with an upfront training kit deposit.',
      bn: 'অস্বাভাবিক উচ্চ বেতন ও অগ্রিম প্রশিক্ষণ ফির দাবিযুক্ত কাল্পনিক রিমোট চাকরি।',
      ur: 'غیر معمولی تنخواہ اور پیشگی ٹریننگ کٹ فیس مانگنے والا فرضی اشتہار۔',
    },
    text: {
      en: `URGENT HIRING: Remote Data Analyst Intern (Work from Home)
Salary: $4,200/month guaranteed for 2 hours of simple copy-paste work per day. No experience or interview needed!

Selected candidates receive a company laptop automatically. Before we ship your equipment and issue your offer letter today, please transfer a $95 security & onboarding kit fee via wire transfer or Steam/Apple gift cards.

Contact HR Coordinator on Telegram @hr_fasttrack_2027 right now — only 2 slots remain for this batch!`,
      bn: `জরুরি নিয়োগ: রিমোট ডেটা অ্যানালিস্ট ইন্টার্ন (বাসা থেকে কাজ)
বেতন: প্রতিদিন মাত্র ২ ঘণ্টা কপি-পেস্ট কাজে নিশ্চিত ৪,২০০ ডলার/মাস। কোনো অভিজ্ঞতা বা ইন্টারভিউ লাগবে না!

নির্বাচিতদের সরাসরি অফিস ল্যাপটপ পাঠানো হবে। অফার লেটার ও ল্যাপটপ পাঠানোর আগে আজই ৯৫ ডলার সিকিউরিটি ও অনবোর্ডিং কিট ফি ব্যাংক ওয়্যার বা গিফট কার্ডের মাধ্যমে পাঠান।

দ্রুত Telegram @hr_fasttrack_2027-এ যোগাযোগ করুন — মাত্র ২টি আসন বাকি আছে!`,
      ur: `فوری بھرتی: ریموٹ ڈیٹا اینالسٹ انٹرن (گھر سے کام)
تنخواہ: روزانہ صرف 2 گھنٹے سادہ کاپی پیسٹ کام پر یقینی 4,200 ڈالر ماہانہ۔ کسی تجربے یا انٹرویو کی ضرورت نہیں!

منتخب امیدواروں کو کمپنی لیپ ٹاپ بھیجا جائے گا۔ آفر لیٹر جاری کرنے سے پہلے آج ہی 95 ڈالر سیکیورٹی اور آن بورڈنگ کٹ فیس گفٹ کارڈ یا وائر ٹرانسفر کے ذریعے ادا کریں۔

ابھی Telegram @hr_fasttrack_2027 پر رابطہ کریں — صرف 2 نشستیں باقی ہیں!`,
    },
  },
  {
    id: 'phishing-sms',
    category: 'email_sms',
    label: {
      en: 'Phishing Message',
      bn: 'ফিশিং বার্তা',
      ur: 'فشنگ پیغام',
    },
    description: {
      en: 'Fictional urgent alert demanding account sign-in and OTP on a lookalike domain.',
      bn: 'নকল ডোমেইনে লগইন ও OTP কোড চাওয়ার কাল্পনিক অ্যাকাউন্ট স্থগিতের সতর্কবার্তা।',
      ur: 'جعلی ڈومین پر لاگ ان اور OTP کوڈ مانگنے والا فرضی اکاؤنٹ معطلی کا پیغام۔',
    },
    text: {
      en: `SECURITY ALERT: Unusual sign-in detected on your student & cloud account. Your account will be permanently suspended within 2 hours unless you verify your identity now.

Confirm your password and enter the 6-digit OTP sent to your phone here:
https://micros0ft-login-verify.top/secure-portal/signin?redirect=http://198.51.100.77/collect

Failure to respond immediately will result in loss of all academic emails and stored files.`,
      bn: `নিরাপত্তা সতর্কতা: আপনার অ্যাকাউন্টে অস্বাভাবিক লগইন শনাক্ত হয়েছে। আগামী ২ ঘণ্টার মধ্যে পরিচয় যাচাই না করলে আপনার অ্যাকাউন্ট স্থায়ীভাবে বন্ধ করে দেওয়া হবে।

আপনার পাসওয়ার্ড নিশ্চিত করুন এবং ফোনে আসা ৬-সংখ্যার OTP কোড নিচের লিংকে দিন:
https://micros0ft-login-verify.top/secure-portal/signin?redirect=http://198.51.100.77/collect

দ্রুত সাড়া না দিলে আপনার সব ইমেইল ও ফাইল হারিয়ে যাবে।`,
      ur: `سیکیورٹی الرٹ: آپ کے اکاؤنٹ پر مشکوک سائن ان کی نشاندہی ہوئی ہے۔ اگر آپ اگلے 2 گھنٹوں میں تصدیق نہیں کرتے تو آپ کا اکاؤنٹ مستقل طور پر معطل کر دیا جائے گا۔

اپنا پاس ورڈ درج کریں اور فون پر موصول ہونے والا 6 ہندسوں کا OTP کوڈ یہاں داخل کریں:
https://micros0ft-login-verify.top/secure-portal/signin?redirect=http://198.51.100.77/collect

فوری کارروائی نہ کرنے پر آپ کی تمام تعلیمی ای میلز اور فائلیں ضائع ہو جائیں گی۔`,
    },
  },
];
