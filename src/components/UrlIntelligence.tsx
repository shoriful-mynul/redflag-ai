import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Link2,
  Loader2,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import type { Language, UrlAnalysisResult } from '../../shared/types.ts';
import type { Translations } from '../data/i18n.ts';
import { RiskGauge } from './RiskGauge.tsx';
import {
  CHECK_STATUS_STYLES,
  SEVERITY_STYLES,
  URL_CATEGORY_ICONS,
} from './ThreatIcons.tsx';

interface UrlIntelligenceProps {
  language: Language;
  t: Translations;
  initialUrl: string | null;
  onConsumeInitialUrl: () => void;
  onSendToWorkspace: (url: string) => void;
}

function formatUrlReport(res: UrlAnalysisResult, t: Translations): string {
  return [
    `RedFlag AI — ${t.urlIntel.heading}`,
    `${t.urlIntel.submittedUrlLabel}: ${res.submittedUrl}`,
    `${t.urlIntel.syntaxScoreLabel}: ${res.riskScore}/100 (${t.riskLevels[res.riskLevel]})`,
    `${res.reputationNotice}`,
    '',
    `## ${t.urlIntel.indicatorsHeading}`,
    ...(res.indicators.length > 0
      ? res.indicators.map(
          (ind) =>
            `- [${ind.id}] ${ind.title} (${t.severities[ind.severity]}, +${ind.appliedPoints}): ${ind.evidence}`
        )
      : [`- ${t.urlIntel.indicatorsEmpty}`]),
    '',
    `## ${t.urlIntel.actionsHeading}`,
    ...res.recommendedActions.map((a) => `- ${a}`),
  ].join('\n');
}

export function UrlIntelligence({
  language,
  t,
  initialUrl,
  onConsumeInitialUrl,
  onSendToWorkspace,
}: UrlIntelligenceProps) {
  const [urlInput, setUrlInput] = useState('');
  const [result, setResult] = useState<UrlAnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [breakdownOpen, setBreakdownOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const seqRef = useRef(0);

  const samples = [
    { key: 'legit' as const, url: 'https://github.com/login' },
    { key: 'lookalike' as const, url: 'https://micros0ft-login-verify.top/signin?next=http://198.51.100.2/a' },
    { key: 'subdomain' as const, url: 'https://google.com.security-check.xyz/verify/account' },
    { key: 'userinfo' as const, url: 'https://fulbright.org@evil-collect.work/claim-scholarship' },
    { key: 'metadataIp' as const, url: 'http://169.254.169.254/latest/meta-data/' },
    { key: 'malformed' as const, url: 'javascript:alert(1)' },
  ];

  const inspectUrl = async (target: string) => {
    const trimmed = target.trim();
    if (!trimmed) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const reqSeq = seqRef.current + 1;
    seqRef.current = reqSeq;

    setIsLoading(true);
    setError(null);
    setUrlInput(trimmed);

    try {
      const res = await fetch('/api/analyze-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: trimmed, language }),
        signal: controller.signal,
      });

      const data = await res.json().catch(() => null);
      if (seqRef.current !== reqSeq) return;

      if (!res.ok || !data) {
        setError(data?.error || t.workspace.networkError);
        setResult(null);
        return;
      }
      setResult(data as UrlAnalysisResult);
      setBreakdownOpen(false);
    } catch (err) {
      if ((err as { name?: string })?.name === 'AbortError') return;
      if (seqRef.current === reqSeq) {
        setError(t.workspace.networkError);
      }
    } finally {
      if (seqRef.current === reqSeq) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    if (initialUrl) {
      onConsumeInitialUrl();
      void inspectUrl(initialUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialUrl]);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void inspectUrl(urlInput);
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(formatUrlReport(result, t));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <div className="max-w-3xl">
        <p className="text-xs font-medium text-sky-400 mb-2">
          {t.urlIntel.staticBadge}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
          {t.urlIntel.heading}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-400 leading-relaxed">
          {t.urlIntel.subtitle}
        </p>
      </div>

      {/* Input form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-[#1E2D4A] bg-[#0D1422] p-5 sm:p-6 space-y-4"
      >
        <label htmlFor="url-input" className="block text-xs font-medium text-slate-300">
          {t.urlIntel.inputLabel}
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1" dir="ltr">
            <Link2
              className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500"
              aria-hidden="true"
            />
            <input
              id="url-input"
              type="text"
              dir="ltr"
              spellCheck={false}
              autoComplete="off"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder={t.urlIntel.placeholder}
              className="w-full rounded-lg border border-[#1E2D4A] bg-[#070B14] ps-10 pe-10 py-3 font-mono text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
            {urlInput && !isLoading && (
              <button
                type="button"
                aria-label={t.urlIntel.clearBtn}
                onClick={() => {
                  setUrlInput('');
                  setResult(null);
                  setError(null);
                }}
                className="absolute end-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading || !urlInput.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white hover:bg-red-500 transition-colors disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>{t.urlIntel.analyzingBtn}</span>
              </>
            ) : (
              <span>{t.urlIntel.analyzeBtn}</span>
            )}
          </button>
        </div>

        {/* Sample quick loaders */}
        <div className="pt-2 flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400 me-1">{t.urlIntel.samplesLabel}:</span>
          {samples.map((s) => (
            <button
              key={s.key}
              type="button"
              disabled={isLoading}
              onClick={() => void inspectUrl(s.url)}
              className="rounded-md border border-[#1E2D4A] bg-[#0B1120] px-2.5 py-1 text-xs text-slate-300 hover:border-sky-500/50 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
            >
              {t.urlIntel.sampleLabels[s.key]}
            </button>
          ))}
        </div>
      </form>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
        >
          <ShieldAlert className="h-4 w-4 mt-0.5 shrink-0 text-red-400" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {!result && !isLoading && !error && (
        <div className="rounded-xl border border-[#1E2D4A] bg-[#0B1120]/70 p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#1E2D4A] bg-[#0D1422] text-slate-400">
            <Link2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-lg font-semibold text-white">
            {t.urlIntel.emptyTitle}
          </h2>
          <p className="mt-1.5 text-sm text-slate-400 max-w-md mx-auto">
            {t.urlIntel.emptyBody}
          </p>
        </div>
      )}

      {result && (
        <div className="space-y-6">
          {/* Explicit static reputation notice */}
          <div className="rounded-lg border border-amber-500/30 bg-amber-500/8 px-4 py-3 flex items-start gap-3">
            <AlertTriangle className="h-4 w-4 mt-0.5 text-amber-400 shrink-0" aria-hidden="true" />
            <div className="text-xs leading-relaxed text-amber-100/90">
              <strong className="text-amber-300">{t.urlIntel.reputationUnavailable}: </strong>
              {result.reputationNotice}
            </div>
          </div>

          {/* Action strip */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs font-mono text-slate-400">
              {result.methodologyVersion} · {result.validSyntax ? 'valid syntax' : result.errorCode}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E2D4A] bg-[#0D1422] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-[#2E436A] hover:text-white cursor-pointer"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copied ? t.urlIntel.copied : t.urlIntel.copyReport}</span>
              </button>
              <button
                type="button"
                onClick={() => onSendToWorkspace(result.submittedUrl)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#243658] bg-[#152036] px-3.5 py-2 text-xs font-medium text-sky-300 hover:border-sky-500/50 hover:text-white cursor-pointer"
              >
                <span>{t.urlIntel.sendToWorkspace}</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Inert Submitted URL + Anatomy */}
          <section className="rounded-xl border border-[#1E2D4A] bg-[#0D1422] p-6 space-y-6">
            <div>
              <div className="text-xs text-slate-400 mb-1.5">
                {t.urlIntel.submittedUrlLabel}
              </div>
              <div
                dir="ltr"
                className="rounded-lg border border-[#1E2D4A] bg-[#070B14] px-4 py-3 font-mono text-xs sm:text-sm text-slate-100 break-all select-all"
              >
                {result.submittedUrl}
              </div>
            </div>

            {result.ssrfTargetClass !== 'none' && (
              <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 flex items-start gap-2.5 text-xs text-red-200">
                <ShieldAlert className="h-4 w-4 mt-0.5 text-red-400 shrink-0" aria-hidden="true" />
                <div>
                  <strong className="text-red-300">{t.urlIntel.ssrfHeading}: </strong>
                  <span className="font-mono">{result.ssrfTargetClass}</span>
                  {result.ssrfBlockedReason && <span> — {result.ssrfBlockedReason}</span>}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 flex justify-center lg:border-e lg:border-[#1E2D4A] lg:pe-6">
                <RiskGauge
                  score={result.riskScore}
                  level={result.riskLevel}
                  levelLabel={t.riskLevels[result.riskLevel]}
                  caption={t.urlIntel.syntaxScoreLabel}
                />
              </div>

              <div className="lg:col-span-8 space-y-5">
                <p className="text-sm text-slate-200 leading-relaxed">{result.riskReason}</p>
                <p className="text-xs text-slate-400">{result.heuristicDisclaimer}</p>

                {result.validSyntax && (
                  <>
                    {/* Color-coded segmented URL anatomy strip */}
                    <div>
                      <h2 className="text-xs font-semibold text-slate-300 mb-2">
                        {t.urlIntel.anatomyHeading}
                      </h2>
                      <div
                        dir="ltr"
                        className="flex flex-wrap items-center gap-1 rounded-lg border border-[#1E2D4A] bg-[#070B14] p-3 font-mono text-xs break-all"
                      >
                        <span className="text-emerald-400">{result.components.protocol}://</span>
                        {result.components.username && (
                          <span className="text-red-400">{result.components.username}@</span>
                        )}
                        {result.components.subdomain && (
                          <span className="text-amber-300">{result.components.subdomain}.</span>
                        )}
                        <span className="text-white font-semibold underline decoration-sky-500/70 underline-offset-4">
                          {result.components.registeredDomain}
                        </span>
                        {result.components.port && (
                          <span className="text-orange-400">:{result.components.port}</span>
                        )}
                        <span className="text-slate-400">{result.components.pathname}</span>
                        {result.components.search && (
                          <span className="text-sky-400">{result.components.search}</span>
                        )}
                      </div>
                    </div>

                    {/* Metrics row */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div className="rounded-lg border border-[#1E2D4A] bg-[#0B1120] p-3">
                        <div className="text-slate-400">{t.urlIntel.lengthMetric}</div>
                        <div className="mt-1 font-mono tabular-nums text-base font-semibold text-white">
                          {result.metrics.totalLength}
                        </div>
                      </div>
                      <div className="rounded-lg border border-[#1E2D4A] bg-[#0B1120] p-3">
                        <div className="text-slate-400">{t.urlIntel.subDepthMetric}</div>
                        <div className="mt-1 font-mono tabular-nums text-base font-semibold text-white">
                          {result.metrics.subdomainDepth}
                        </div>
                      </div>
                      <div className="rounded-lg border border-[#1E2D4A] bg-[#0B1120] p-3">
                        <div className="text-slate-400">{t.urlIntel.encodedMetric}</div>
                        <div className="mt-1 font-mono tabular-nums text-base font-semibold text-white">
                          {result.metrics.percentEncodedCount}
                        </div>
                      </div>
                      <div className="rounded-lg border border-[#1E2D4A] bg-[#0B1120] p-3">
                        <div className="text-slate-400">{t.urlIntel.entropyMetric}</div>
                        <div className="mt-1 font-mono tabular-nums text-base font-semibold text-white">
                          {result.metrics.hostnameEntropy}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Score breakdown accordion */}
            <div className="pt-4 border-t border-[#1E2D4A]">
              <button
                type="button"
                onClick={() => setBreakdownOpen((v) => !v)}
                aria-expanded={breakdownOpen}
                className="inline-flex items-center gap-2 text-xs font-medium text-sky-400 hover:text-sky-300 cursor-pointer"
              >
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>{t.urlIntel.scoreBreakdownToggle}</span>
                {breakdownOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>

              {breakdownOpen && (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-xs text-start border-collapse">
                    <thead>
                      <tr className="border-b border-[#1E2D4A] text-slate-400">
                        <th className="py-2 pe-3 text-start font-medium">{t.results.colFinding}</th>
                        <th className="py-2 px-3 text-start font-medium">{t.results.colFamily}</th>
                        <th className="py-2 px-3 text-end font-medium">{t.results.colBase}</th>
                        <th className="py-2 px-3 text-end font-medium">{t.results.colMult}</th>
                        <th className="py-2 px-3 text-end font-medium">{t.results.colApplied}</th>
                        <th className="py-2 ps-3 text-start font-medium">{t.results.colRule}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1E2D4A]/60">
                      {result.indicators.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="py-3 text-slate-400">
                            {t.urlIntel.indicatorsEmpty}
                          </td>
                        </tr>
                      ) : (
                        result.indicators.map((ind) => (
                          <tr key={ind.id} className="text-slate-200">
                            <td className="py-2.5 pe-3">
                              <span className="font-mono text-slate-400 me-1.5">{ind.id}</span>
                              {ind.title}
                            </td>
                            <td className="py-2.5 px-3 font-mono text-slate-400">{ind.category}</td>
                            <td className="py-2.5 px-3 text-end font-mono tabular-nums">{ind.baseWeight}</td>
                            <td className="py-2.5 px-3 text-end font-mono tabular-nums">{ind.severityMultiplier}×</td>
                            <td className="py-2.5 px-3 text-end font-mono tabular-nums font-semibold text-white">
                              +{ind.appliedPoints}
                            </td>
                            <td className="py-2.5 ps-3 text-slate-400">{ind.deduplicationNote}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>

          {/* Detected Structural Indicators */}
          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold text-white">
              {t.urlIntel.indicatorsHeading}
              <span className="ms-2 font-mono text-sm font-normal text-slate-400 tabular-nums">
                ({result.indicators.length})
              </span>
            </h2>

            {result.indicators.length === 0 ? (
              <div className="rounded-xl border border-[#1E2D4A] bg-[#0D1422] p-5 flex items-center gap-3 text-sm text-emerald-300">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{t.urlIntel.indicatorsEmpty}</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {result.indicators.map((ind) => {
                  const Icon = URL_CATEGORY_ICONS[ind.category];
                  const sev = SEVERITY_STYLES[ind.severity];
                  return (
                    <article
                      key={ind.id}
                      className="rounded-xl border border-[#1E2D4A] bg-[#0D1422] p-5 space-y-3"
                    >
                      <div className="flex items-start gap-3">
                        <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${sev.border} ${sev.bg} ${sev.text}`}>
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 text-xs">
                            <span className="font-mono text-slate-400">{ind.id}</span>
                            <span aria-hidden="true" className="text-slate-600">·</span>
                            <span className={`font-semibold ${sev.text}`}>
                              {t.severities[ind.severity]}
                            </span>
                            <span aria-hidden="true" className="text-slate-600">·</span>
                            <span className="font-mono tabular-nums text-slate-300">
                              +{ind.appliedPoints}
                            </span>
                          </div>
                          <h3 className="mt-1 font-display text-base font-semibold text-white">
                            {ind.title}
                          </h3>
                        </div>
                      </div>

                      <div
                        dir="ltr"
                        className="rounded-lg border border-[#1E2D4A] bg-[#070B14] px-3 py-2 font-mono text-xs text-red-200 break-all"
                      >
                        {ind.evidence}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{ind.explanation}</p>
                      <p className="text-xs text-sky-300 leading-relaxed">
                        {ind.recommendedAction}
                      </p>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Syntax Hygiene Checks & Domain Observations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-xl border border-[#1E2D4A] bg-[#0D1422] p-6 space-y-3">
              <h2 className="font-display text-lg font-semibold text-white">
                {t.urlIntel.checksHeading}
              </h2>
              <ul className="space-y-2.5">
                {result.checks.map((chk) => {
                  const st = CHECK_STATUS_STYLES[chk.status];
                  const Icon = st.icon;
                  return (
                    <li
                      key={chk.id}
                      className="flex items-start gap-2.5 border-t border-[#1E2D4A]/60 pt-2.5 first:border-t-0 first:pt-0"
                    >
                      <Icon className={`h-4 w-4 mt-0.5 shrink-0 ${st.text}`} aria-hidden="true" />
                      <div className="min-w-0 text-xs">
                        <div className="font-semibold text-slate-100">{chk.label}</div>
                        <div className="text-slate-400 mt-0.5">{chk.detail}</div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className="rounded-xl border border-[#1E2D4A] bg-[#0B1120] p-6 space-y-3">
              <h2 className="font-display text-lg font-semibold text-white">
                {t.urlIntel.observationsHeading}
              </h2>
              <ul className="space-y-3">
                {result.observations.map((obs, idx) => (
                  <li key={idx} className="border-t border-[#1E2D4A]/60 pt-2.5 first:border-t-0 first:pt-0 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-slate-400">{obs.label}</span>
                      <span className="font-mono text-slate-100 break-all">{obs.value}</span>
                    </div>
                    <p className="mt-1 text-slate-400">{obs.detail}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Actions & Limitations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-xl border border-[#1E2D4A] bg-[#0D1422] p-6 space-y-3">
              <h2 className="font-display text-base font-semibold text-white">
                {t.urlIntel.actionsHeading}
              </h2>
              <ul className="space-y-2 text-xs text-slate-200 leading-relaxed">
                {result.recommendedActions.map((a, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-[#1E2D4A] bg-[#0B1120] p-6 space-y-2.5">
              <h2 className="font-display text-base font-semibold text-white">
                {t.urlIntel.limitationsHeading}
              </h2>
              <ul className="space-y-1.5 text-xs text-slate-400 leading-relaxed">
                {result.limitations.map((l, idx) => (
                  <li key={idx}>· {l}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
