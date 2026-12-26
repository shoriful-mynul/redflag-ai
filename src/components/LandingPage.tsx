import { ArrowRight, Calculator, FileSearch, Link2, Lock, ShieldCheck } from 'lucide-react';
import type { ContentCategory, Language } from '../../shared/types.ts';
import type { DemoCase } from '../data/demoCases.ts';
import { DEMO_CASES } from '../data/demoCases.ts';
import type { Translations } from '../data/i18n.ts';
import { CATEGORY_ICONS } from './ThreatIcons.tsx';

interface LandingPageProps {
  language: Language;
  t: Translations;
  onStartAnalyze: (category?: ContentCategory) => void;
  onOpenUrlCheck: () => void;
  onLoadDemo: (demo: DemoCase) => void;
}

const PIPELINE_ICONS = [Lock, FileSearch, ShieldCheck, Calculator];

export function LandingPage({
  language,
  t,
  onStartAnalyze,
  onOpenUrlCheck,
  onLoadDemo,
}: LandingPageProps) {
  const categories: ContentCategory[] = [
    'scholarship',
    'internship_job',
    'email_sms',
    'social_messaging',
    'general',
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#1E2D4A]/70 hero-grid-surface">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 start-1/4 h-72 w-72 rounded-full bg-red-600/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 end-1/4 h-64 w-64 rounded-full bg-sky-500/8 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left headline column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-medium text-sky-400 mb-4 tracking-wide">
                {t.hero.eyebrow}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance leading-[1.12]">
                {t.hero.titleStart}{' '}
                <span className="text-red-500">{t.hero.titleAccent}</span>
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onStartAnalyze()}
                  className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                >
                  <span>{t.hero.ctaAnalyze}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenUrlCheck}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#243658] bg-[#0D1422] px-5 py-3 text-sm font-medium text-slate-200 hover:border-sky-500/50 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Link2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>{t.hero.ctaUrl}</span>
                </button>
              </div>

              {/* Interactive category launchers */}
              <div className="mt-8 pt-6 border-t border-[#1E2D4A]/80 flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const Icon = CATEGORY_ICONS[cat];
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => onStartAnalyze(cat)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#1E2D4A] bg-[#0B1120]/90 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-red-500/40 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Icon className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      <span>{t.categories[cat]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right pipeline blueprint column */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="h-full rounded-xl border border-[#1E2D4A] bg-[#0B1120]/95 p-6 flex flex-col justify-between">
                <div>
                  <h2 className="font-display text-base font-semibold text-white">
                    {t.hero.pipelineHeading}
                  </h2>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                    {t.hero.pipelineSub}
                  </p>
                </div>

                <ol className="mt-6 space-y-4">
                  {t.hero.pipelineSteps.map((step, idx) => {
                    const Icon = PIPELINE_ICONS[idx] ?? ShieldCheck;
                    return (
                      <li
                        key={step.title}
                        className="flex items-start gap-3.5 pb-4 border-b border-[#1E2D4A]/60 last:border-b-0 last:pb-0"
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#152036] text-sky-400 border border-[#243658]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-slate-100">
                            {step.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-slate-400 leading-relaxed">
                            {step.detail}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural pillars */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {t.hero.pillarsHeading}
        </h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.hero.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="border-t border-[#243658] pt-5 flex flex-col"
            >
              <h3 className="font-display text-base font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Fictional Demo Showcase */}
      <section className="border-t border-[#1E2D4A]/70 bg-[#0B1120]/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-16">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {t.hero.demoHeading}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-400 leading-relaxed">
              {t.hero.demoSubtitle}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {DEMO_CASES.map((demo) => {
              const Icon = CATEGORY_ICONS[demo.category];
              const isLegit = demo.expectedKind === 'legitimate';
              return (
                <article
                  key={demo.id}
                  className="rounded-xl border border-[#1E2D4A] bg-[#0D1422] p-6 flex flex-col justify-between hover:border-[#2C426B] transition-colors"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <Icon
                        className={`h-3.5 w-3.5 shrink-0 ${isLegit ? 'text-emerald-400' : 'text-red-400'}`}
                        aria-hidden="true"
                      />
                      <span>{t.categories[demo.category]}</span>
                      <span aria-hidden="true">·</span>
                      <span className={isLegit ? 'text-emerald-400' : 'text-amber-400'}>
                        {isLegit ? t.hero.legitimateBadge : t.hero.fictionalBadge}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold text-white">
                      {demo.label[language]}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                      {demo.description[language]}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onLoadDemo(demo)}
                    className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#243658] bg-[#111A2C] px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                      isLegit
                        ? 'hover:border-emerald-500/60 hover:bg-emerald-600/10 focus-visible:ring-emerald-500'
                        : 'hover:border-red-500/60 hover:bg-red-600/10 focus-visible:ring-red-500'
                    }`}
                  >
                    <span>{t.hero.loadDemo}</span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
