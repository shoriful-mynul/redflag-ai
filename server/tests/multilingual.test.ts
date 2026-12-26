import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DEMO_CASES } from '../../src/data/demoCases.ts';
import { I18N } from '../../src/data/i18n.ts';
import { SAFETY_TOPICS } from '../../src/data/safetyContent.ts';
import { runIntelligencePipeline } from '../geminiAnalyzer.ts';
import {
  PROMPT_INJECTION_WARNINGS,
  SERVER_ERROR_MESSAGES,
  URL_HEURISTIC_DISCLAIMERS,
  URL_REPUTATION_NOTICES,
} from '../i18n.ts';

function collectShape(obj: unknown, prefix = ''): string[] {
  if (Array.isArray(obj)) {
    return [`${prefix}[]=${obj.length}`];
  }
  if (obj && typeof obj === 'object') {
    const keys: string[] = [];
    for (const key of Object.keys(obj as Record<string, unknown>).sort()) {
      const next = prefix ? `${prefix}.${key}` : key;
      keys.push(next);
      keys.push(...collectShape((obj as Record<string, unknown>)[key], next));
    }
    return keys;
  }
  return [];
}

function collectStrings(obj: unknown): string[] {
  if (typeof obj === 'string') return [obj];
  if (Array.isArray(obj)) return obj.flatMap(collectStrings);
  if (obj && typeof obj === 'object') {
    return Object.values(obj as Record<string, unknown>).flatMap(collectStrings);
  }
  return [];
}

const CJK_RE = /[\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF]/;

describe('multilingual parity & integrity', () => {
  it('maintains 100% recursive key parity and array lengths across en, bn, and ur UI dictionaries', () => {
    const enShape = collectShape(I18N.en);
    const bnShape = collectShape(I18N.bn);
    const urShape = collectShape(I18N.ur);

    assert.deepEqual(bnShape, enShape);
    assert.deepEqual(urShape, enShape);
  });

  it('contains no accidental CJK characters in Bengali or Urdu UI strings', () => {
    for (const str of [...collectStrings(I18N.bn), ...collectStrings(I18N.ur)]) {
      assert.equal(CJK_RE.test(str), false, `Unexpected CJK text in: ${str}`);
    }
  });

  it('provides localized demo cases (3 suspicious + 1 legitimate) and safety topics for en, bn, and ur', () => {
    assert.equal(DEMO_CASES.length, 4);
    assert.equal(DEMO_CASES.filter((d) => d.expectedKind === 'suspicious').length, 3);
    assert.equal(DEMO_CASES.filter((d) => d.expectedKind === 'legitimate').length, 1);

    for (const demo of DEMO_CASES) {
      for (const lang of ['en', 'bn', 'ur'] as const) {
        assert.ok(demo.label[lang].length > 0);
        assert.ok(demo.description[lang].length > 0);
        assert.ok(demo.text[lang].length >= 20);
      }
    }

    assert.equal(SAFETY_TOPICS.length, 7);
    for (const topic of SAFETY_TOPICS) {
      for (const lang of ['en', 'bn', 'ur'] as const) {
        assert.ok(topic.title[lang].length > 0);
        assert.ok(topic.summary[lang].length > 0);
        assert.ok(topic.warningSigns[lang].length >= 2);
        assert.ok(topic.checklist[lang].length >= 2);
      }
    }
  });

  it('discloses Google Gemini processing and avoids claiming quote matching equals factual verification', () => {
    for (const lang of ['en', 'bn', 'ur'] as const) {
      assert.ok(I18N[lang].workspace.privacyNote.includes('Google Gemini'));
      assert.ok(I18N[lang].about.privacyItems.some((item) => item.includes('Google Gemini')));
    }
    assert.equal(I18N.en.results.auditFacts.toLowerCase().includes('verified fact'), false);
    assert.equal(I18N.en.hero.pillars.some((p) => p.body.toLowerCase().includes('never logged or stored')), false);
  });

  it('provides localized server error and URL disclaimer messages for en, bn, and ur', () => {
    const enErrKeys = Object.keys(SERVER_ERROR_MESSAGES.en).sort();
    assert.deepEqual(Object.keys(SERVER_ERROR_MESSAGES.bn).sort(), enErrKeys);
    assert.deepEqual(Object.keys(SERVER_ERROR_MESSAGES.ur).sort(), enErrKeys);

    for (const lang of ['en', 'bn', 'ur'] as const) {
      assert.ok(PROMPT_INJECTION_WARNINGS[lang].length > 10);
      assert.ok(URL_REPUTATION_NOTICES[lang].length > 10);
      assert.ok(URL_HEURISTIC_DISCLAIMERS[lang].length > 10);
    }
  });

  it('preserves verbatim Bengali and Urdu excerpts inside runIntelligencePipeline', async () => {
    const bnQuote = 'ভিসা ও নিবন্ধন ফি বাবদ ৮,৫০০ টাকা ব্যক্তিগত নম্বরে পাঠান';
    const bnText = `অভিনন্দন! আপনি চাকরির জন্য নির্বাচিত হয়েছেন। আজই ${bnQuote}।`;
    const bnRes = await runIntelligencePipeline({
      text: bnText,
      category: 'internship_job',
      language: 'bn',
      callModelOverride: async () =>
        JSON.stringify({
          summary: 'এই বার্তায় অগ্রিম অর্থ প্রদানের স্পষ্ট ইঙ্গিত পাওয়া গেছে।',
          observedEvidence: [
            {
              category: 'payment_demand',
              excerpt: bnQuote,
              fact: 'ব্যক্তিগত নম্বরে অগ্রিম নিবন্ধন ও ভিসা ফি দাবি করা হয়েছে।',
            },
          ],
          findings: [
            {
              title: 'অগ্রিম ফি দাবি',
              indicatorType: 'advance_fee_request',
              severity: 'high',
              excerpt: bnQuote,
              explanation: 'চাকরি নিশ্চিত করার আগে অগ্রিম ফি চাওয়া হয়েছে।',
              whyItMatters: 'বৈধ নিয়োগদাতারা সাধারণত ব্যক্তিগত নম্বরে ফি নেন না।',
              recommendedAction: 'কোনো অর্থ পাঠানোর আগে প্রতিষ্ঠানটি যাচাই করুন।',
            },
          ],
          unverifiedClaims: [],
          missingInformation: ['প্রতিষ্ঠানের অফিসিয়াল ওয়েবসাইট নেই।'],
          legitimateSignals: [],
          recommendedActions: ['ব্যক্তিগত নম্বরে টাকা পাঠাবেন না।'],
          analysisLimitations: ['শুধুমাত্র প্রদত্ত বার্তা বিশ্লেষণ করা হয়েছে।'],
        }),
    });
    assert.equal(bnRes.findings.length, 1);
    assert.equal(bnRes.findings[0].excerpt, bnQuote);
    assert.equal(bnRes.validationAudit.detectedScript, 'bengali');

    const urQuote = 'اپنا پاس ورڈ اور OTP کوڈ ابھی بھیجیں';
    const urText = `ضروری اطلاع: اکاؤنٹ بند ہونے سے بچانے کے لیے ${urQuote}۔ شکریہ۔`;
    const urRes = await runIntelligencePipeline({
      text: urText,
      category: 'email_sms',
      language: 'ur',
      callModelOverride: async () =>
        JSON.stringify({
          summary: 'اس پیغام میں پاس ورڈ اور OTP کوڈ طلب کیا گیا ہے۔',
          observedEvidence: [
            {
              category: 'credential_request',
              excerpt: urQuote,
              fact: 'پاس ورڈ اور OTP کوڈ بھیجنے کا مطالبہ کیا گیا ہے۔',
            },
          ],
          findings: [
            {
              title: 'پاس ورڈ اور OTP کا مطالبہ',
              indicatorType: 'credential_theft',
              severity: 'critical',
              excerpt: urQuote,
              explanation: 'یہ پیغام براہِ راست لاگ ان معلومات مانگ رہا ہے۔',
              whyItMatters: 'OTP یا پاس ورڈ دینے سے اکاؤنٹ ہیک ہو سکتا ہے۔',
              recommendedAction: 'کوئی کوڈ یا پاس ورڈ ہرگز شیئر نہ کریں۔',
            },
          ],
          unverifiedClaims: [],
          missingInformation: ['بھیجنے والے کا آفیشل ای میل موجود نہیں ہے۔'],
          legitimateSignals: [],
          recommendedActions: ['پیغام نظر انداز کریں اور آفیشل پورٹل پر چیک کریں۔'],
          analysisLimitations: ['صرف فراہم کردہ متن کا تجزیہ کیا گیا ہے۔'],
        }),
    });
    assert.equal(urRes.findings.length, 1);
    assert.equal(urRes.findings[0].excerpt, urQuote);
    assert.equal(urRes.validationAudit.detectedScript, 'arabic_urdu');
  });
});
