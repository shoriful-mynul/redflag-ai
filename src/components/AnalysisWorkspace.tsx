import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FlaskConical,
  Loader2,
  Lock,
  RotateCcw,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import type { ContentCategory, Language } from '../../shared/types.ts';
import { DEMO_CASES, type DemoCase } from '../data/demoCases.ts';
import type { Translations } from '../data/i18n.ts';
import { CATEGORY_ICONS } from './ThreatIcons.tsx';

const MAX_CHARS = 12_000;
const MIN_CHARS = 10;

interface AnalysisWorkspaceProps {
  text: string;
  onTextChange: (val: string) => void;
  category: ContentCategory;
  onCategoryChange: (cat: ContentCategory) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  activeDemoId: string | null;
  onLoadDemo: (demo: DemoCase) => void;
  isAnalyzing: boolean;
  error: string | null;
  geminiConfigured: boolean | null;
  serverOffline: boolean;
  onSubmit: () => void;
  t: Translations;
}

const CATEGORIES: ContentCategory[] = [
  'scholarship',
  'internship_job',
  'email_sms',
  'social_messaging',
  'general',
];

export function AnalysisWorkspace({
  text,
  onTextChange,
  category,
  onCategoryChange,
  language,
  onLanguageChange,
  activeDemoId,
  onLoadDemo,
  isAnalyzing,
  error,
  geminiConfigured,
  serverOffline,
  onSubmit,
  t,
}: AnalysisWorkspaceProps) {
  const [scanStepIdx, setScanStepIdx] = useState(0);

  useEffect(() => {
    if (!isAnalyzing) {
      setScanStepIdx(0);
      return;
    }
    const interval = setInterval(() => {
      setScanStepIdx((prev) => Math.min(prev + 1, t.workspace.scanningSteps.length - 1));
    }, 1800);
    return () => clearInterval(interval);
  }, [isAnalyzing, t.workspace.scanningSteps.length]);

  const trimmedLen = text.trim().length;
  const overLimit = text.length > MAX_CHARS;
  const tooShort = trimmedLen > 0 && trimmedLen < MIN_CHARS;
  const canSubmit = !isAnalyzing && trimmedLen >= MIN_CHARS && !overLimit;
  const capacityPct = Math.min(100, Math.round((text.length / MAX_CHARS) * 100));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    onSubmit();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-12">
      <div className="max-w-3xl">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
          {t.workspace.heading}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-400 leading-relaxed">
          {t.workspace.subtitle}
        </p>
      </div>

      {/* Availability warning only when genuinely unavailable */}
      {(serverOffline || geminiConfigured === false) && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-lg border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-sm text-amber-200"
        >
          <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0 text-amber-400" aria-hidden="true" />
          <span>{serverOffline ? t.workspace.networkError : t.workspace.apiUnavailable}</span>
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main composer */}
        <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-6">
          {/* Category selector tiles */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-2.5">
              {t.workspace.categoryLabel}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {CATEGORIES.map((cat) => {
                const Icon = CATEGORY_ICONS[cat];
                const selected = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    disabled={isAnalyzing}
                    onClick={() => onCategoryChange(cat)}
                    aria-pressed={selected}
                    className={`flex flex-col items-start gap-1.5 rounded-lg border p-3 text-start text-xs font-medium transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                      selected
                        ? 'border-red-500/60 bg-red-600/12 text-white'
                        : 'border-[#1E2D4A] bg-[#0D1422] text-slate-300 hover:border-[#2E436A] hover:text-white'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${selected ? 'text-red-400' : 'text-slate-400'}`}
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{t.categories[cat]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Textarea composer card (no silent maxLength truncation so over-limit warning shows clearly) */}
          <div className="rounded-xl border border-[#1E2D4A] bg-[#0D1422] overflow-hidden">
            <div className="flex items-center justify-between gap-3 border-b border-[#1E2D4A] px-4 py-2.5 bg-[#0B1120]">
              <label htmlFor="analysis-input" className="text-xs font-medium text-slate-300">
                {t.workspace.textLabel}
              </label>
              <div className="flex items-center gap-3">
                <span
                  className={`font-mono tabular-nums text-xs ${
                    overLimit ? 'text-red-400 font-semibold' : 'text-slate-400'
                  }`}
                >
                  {text.length.toLocaleString()} / {MAX_CHARS.toLocaleString()}
                </span>
                {text.length > 0 && !isAnalyzing && (
                  <button
                    type="button"
                    onClick={() => onTextChange('')}
                    className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.workspace.clearButton}</span>
                  </button>
                )}
              </div>
            </div>

            <textarea
              id="analysis-input"
              dir="auto"
              rows={10}
              value={text}
              disabled={isAnalyzing}
              onChange={(e) => onTextChange(e.target.value)}
              placeholder={t.workspace.placeholder}
              className="w-full resize-y bg-[#070B14] px-4 py-3.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none disabled:opacity-60 leading-relaxed"
            />

            {/* Capacity bar / scanline progress */}
            <div className="relative h-1 w-full bg-[#152036] overflow-hidden">
              {isAnalyzing ? (
                <div className="h-full w-1/3 bg-red-500 animate-scan" />
              ) : (
                <div
                  className={`h-full transition-all duration-150 ${
                    overLimit ? 'bg-red-500' : capacityPct > 85 ? 'bg-amber-500' : 'bg-sky-500/70'
                  }`}
                  style={{ width: `${capacityPct}%` }}
                />
              )}
            </div>

            <div className="px-4 py-3 flex items-start gap-2 text-xs text-slate-400 bg-[#0B1120]">
              <Lock className="h-3.5 w-3.5 mt-0.5 shrink-0 text-slate-500" aria-hidden="true" />
              <span>{t.workspace.privacyNote}</span>
            </div>
          </div>

          {/* Inline validation errors */}
          {overLimit && (
            <p role="alert" className="text-xs font-medium text-red-400">
              {t.workspace.charLimitExceeded}
            </p>
          )}
          {tooShort && (
            <p role="alert" className="text-xs font-medium text-amber-400">
              {t.workspace.minCharError}
            </p>
          )}

          {/* Active analysis staged progress */}
          {isAnalyzing && (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-[#1E2D4A] bg-[#0B1120] p-4 space-y-2.5"
            >
              {t.workspace.scanningSteps.map((step, idx) => {
                const done = idx < scanStepIdx;
                const active = idx === scanStepIdx;
                return (
                  <div
                    key={step}
                    className={`flex items-center gap-2.5 text-xs ${
                      done
                        ? 'text-emerald-400'
                        : active
                          ? 'text-white font-medium'
                          : 'text-slate-500'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : active ? (
                      <Loader2 className="h-4 w-4 shrink-0 animate-spin text-red-400" aria-hidden="true" />
                    ) : (
                      <span className="h-4 w-4 shrink-0 rounded-full border border-slate-700" aria-hidden="true" />
                    )}
                    <span>{step}</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Request error state */}
          {error && !isAnalyzing && (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <ShieldAlert className="h-4 w-4 mt-0.5 shrink-0 text-red-400" aria-hidden="true" />
                <span>{error}</span>
              </div>
              {canSubmit && (
                <button
                  type="button"
                  onClick={onSubmit}
                  className="inline-flex items-center gap-1.5 rounded-md border border-red-400/40 bg-red-500/15 px-3 py-1.5 text-xs font-medium text-red-100 hover:bg-red-500/25 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.workspace.retry}</span>
                </button>
              )}
            </div>
          )}

          {/* Bottom controls row */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="w-full sm:w-auto">
              <label htmlFor="explanation-lang" className="block text-xs font-medium text-slate-300 mb-1.5">
                {t.workspace.languageLabel}
              </label>
              <select
                id="explanation-lang"
                value={language}
                disabled={isAnalyzing}
                onChange={(e) => onLanguageChange(e.target.value as Language)}
                className="w-full sm:w-52 rounded-lg border border-[#1E2D4A] bg-[#0D1422] px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400 disabled:opacity-60"
              >
                <option value="en">English</option>
                <option value="bn">বাংলা (Bengali)</option>
                <option value="ur">اردو (Urdu)</option>
              </select>
              <p className="mt-1.5 text-[11px] text-slate-400">
                {t.workspace.quotePreserveHint}
              </p>
            </div>

            <button
              type="submit"
              disabled={!canSubmit}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white hover:bg-red-500 transition-colors disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>{t.workspace.analyzingButton}</span>
                </>
              ) : (
                <>
                  <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  <span>{t.workspace.analyzeButton}</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Fictional demos sidebar */}
        <aside className="lg:col-span-4 rounded-xl border border-[#1E2D4A] bg-[#0B1120] p-5 space-y-4">
          <div className="flex items-start gap-2.5">
            <FlaskConical className="h-4 w-4 mt-0.5 shrink-0 text-amber-400" aria-hidden="true" />
            <div>
              <h2 className="font-display text-sm font-semibold text-white">
                {t.workspace.demosHeading}
              </h2>
              <p className="mt-0.5 text-xs text-slate-400 leading-relaxed">
                {t.workspace.demosNote}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {DEMO_CASES.map((demo) => {
              const Icon = CATEGORY_ICONS[demo.category];
              const isSelected = activeDemoId === demo.id;
              const isLegit = demo.expectedKind === 'legitimate';
              return (
                <button
                  key={demo.id}
                  type="button"
                  disabled={isAnalyzing}
                  onClick={() => onLoadDemo(demo)}
                  className={`w-full rounded-lg border p-3.5 text-start transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isSelected
                      ? isLegit
                        ? 'border-emerald-500/50 bg-emerald-500/10'
                        : 'border-amber-500/50 bg-amber-500/10'
                      : 'border-[#1E2D4A] bg-[#0D1422] hover:border-[#2E436A]'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 ${isLegit ? 'text-emerald-400' : 'text-red-400'}`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{t.categories[demo.category]}</span>
                    <span aria-hidden="true">·</span>
                    <span className={isLegit ? 'text-emerald-400 shrink-0' : 'text-amber-400 shrink-0'}>
                      {isLegit ? t.hero.legitimateBadge : t.hero.fictionalBadge}
                    </span>
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-slate-100">
                    {demo.label[language]}
                  </div>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                    {demo.description[language]}
                  </p>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
