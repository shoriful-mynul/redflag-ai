import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  FileText,
  HelpCircle,
  Link2,
  Printer,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import type { AnalysisResult } from '../../shared/types.ts';
import type { Translations } from '../data/i18n.ts';
import { HighlightedText } from './HighlightedText.tsx';
import { RiskGauge } from './RiskGauge.tsx';
import {
  CATEGORY_ICONS,
  INDICATOR_ICONS,
  RISK_STYLES,
  SEVERITY_STYLES,
} from './ThreatIcons.tsx';

interface ResultsDashboardProps {
  result: AnalysisResult | null;
  t: Translations;
  onNewAnalysis: () => void;
  onInspectUrl: (url: string) => void;
}

function serializeReport(result: AnalysisResult, t: Translations): string {
  const lines: string[] = [
    t.results.exportedReportTitle,
    `${t.results.reportId}: ${result.id}`,
    `Timestamp: ${result.analyzedAt}`,
    `${t.results.category}: ${t.categories[result.category]}`,
    `${t.results.scoreLabel}: ${result.risk.insufficientEvidence ? 'N/A' : `${result.risk.score}/100`} (${t.riskLevels[result.risk.level]})`,
    `${t.results.heuristicNote}`,
    '',
    `## ${t.results.tocSummary}`,
    result.summary,
    '',
    `## ${t.results.observedHeading}`,
    ...(result.observedEvidence.length > 0
      ? result.observedEvidence.map((o) => `- [${o.id}] "${o.excerpt}" — ${o.fact}`)
      : [`- ${t.results.observedEmpty}`]),
    '',
    `## ${t.results.findingsHeading}`,
    ...(result.findings.length > 0
      ? result.findings.flatMap((f) => [
          `- [${f.id}] ${f.title} (${t.severities[f.severity]}, +${f.appliedPoints} pts)`,
          `  ${t.results.supportingQuote}: "${f.excerpt}"`,
          `  ${t.results.explanation}: ${f.explanation}`,
          `  ${t.results.recommendedAction}: ${f.recommendedAction}`,
        ])
      : [`- ${t.results.findingsEmpty}`]),
    '',
    `## ${t.results.unverifiedHeading}`,
    ...(result.unverifiedClaims.length > 0
      ? result.unverifiedClaims.map((c) => `- ${c.claim} — ${c.reason}`)
      : [`- ${t.results.unverifiedEmpty}`]),
    '',
    `## ${t.results.missingHeading}`,
    ...(result.missingInformation.length > 0
      ? result.missingInformation.map((m) => `- ${m}`)
      : [`- ${t.results.missingEmpty}`]),
    '',
    `## ${t.results.actionsHeading}`,
    ...result.recommendedActions.map((a) => `- ${a}`),
    '',
    `## ${t.results.limitationsHeading}`,
    ...result.analysisLimitations.map((l) => `- ${l}`),
  ];
  return lines.join('\n');
}

export function ResultsDashboard({
  result,
  t,
  onNewAnalysis,
  onInspectUrl,
}: ResultsDashboardProps) {
  const [breakdownOpen, setBreakdownOpen] = useState(false);
  const [copiedReport, setCopiedReport] = useState(false);
  const [copiedQuoteId, setCopiedQuoteId] = useState<string | null>(null);
  const [activeFindingId, setActiveFindingId] = useState<string | null>(null);

  if (!result) {
    return (
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-20 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#1E2D4A] bg-[#0D1422] text-slate-400">
          <FileText className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-bold text-white">
          {t.results.emptyTitle}
        </h1>
        <p className="mt-2 text-sm text-slate-400 max-w-md mx-auto">
          {t.results.emptyBody}
        </p>
        <button
          type="button"
          onClick={onNewAnalysis}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-500 transition-colors cursor-pointer"
        >
          <span>{t.results.emptyCta}</span>
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </button>
      </div>
    );
  }

  const CatIcon = CATEGORY_ICONS[result.category];

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(serializeReport(result, t));
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleCopyQuote = async (id: string, quote: string) => {
    try {
      await navigator.clipboard.writeText(quote);
      setCopiedQuoteId(id);
      setTimeout(() => setCopiedQuoteId(null), 1800);
    } catch {
      // Ignore silently
    }
  };

  const handleSelectFinding = (id: string) => {
    setActiveFindingId(id);
    const el = document.getElementById(`finding-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const tocLinks = [
    { id: 'sec-summary', label: t.results.tocSummary },
    { id: 'sec-highlights', label: t.results.tocHighlights },
    { id: 'sec-observed', label: t.results.tocEvidence },
    { id: 'sec-indicators', label: t.results.tocIndicators },
    { id: 'sec-unverified', label: t.results.tocUnverified },
    { id: 'sec-missing', label: t.results.tocMissing },
    { id: 'sec-actions', label: t.results.tocActions },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Top actions & quick jump */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-[#1E2D4A] pb-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <button
            type="button"
            onClick={onNewAnalysis}
            className="text-sky-400 hover:text-sky-300 font-medium cursor-pointer"
          >
            {t.results.newAnalysis}
          </button>
          <span aria-hidden="true">/</span>
          <span className="font-mono text-slate-300">{result.id}</span>
          <span aria-hidden="true">·</span>
          <span>{t.categories[result.category]}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyReport}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E2D4A] bg-[#0D1422] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-[#2E436A] hover:text-white cursor-pointer"
          >
            {copiedReport ? (
              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{copiedReport ? t.results.copied : t.results.copyReport}</span>
          </button>
          <button
            type="button"
            onClick={async (e) => {
              e.preventDefault();
              try {
                const { jsPDF } = await import('jspdf');
                const doc = new jsPDF({ unit: 'pt', format: 'a4' });
                const pageWidth = doc.internal.pageSize.getWidth();
                const margin = 40;
                const maxLineWidth = pageWidth - margin * 2;
                let cursorY = 50;

                const checkPageBreak = (neededHeight: number) => {
                  if (cursorY + neededHeight > doc.internal.pageSize.getHeight() - 40) {
                    doc.addPage();
                    cursorY = 50;
                  }
                };

                // Title & Metadata
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(18);
                doc.setTextColor(15, 23, 42); // slate-900
                doc.text('RedFlag AI — Forensic Analysis Report', margin, cursorY);
                cursorY += 24;

                doc.setFont('helvetica', 'normal');
                doc.setFontSize(10);
                doc.setTextColor(71, 85, 105); // slate-600
                doc.text(`Report ID: ${result.id}  |  Category: ${result.category}  |  Model: ${result.model}`, margin, cursorY);
                cursorY += 16;
                doc.text(`Analyzed At: new Date(result.analyzedAt).toUTCString()`, margin, cursorY);
                cursorY += 24;

                // Risk Score Box
                checkPageBreak(60);
                doc.setFillColor(241, 245, 249); // slate-100
                doc.roundedRect(margin, cursorY, maxLineWidth, 50, 4, 4, 'F');
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(12);
                doc.setTextColor(15, 23, 42);
                doc.text(`Risk Level: ${result.risk.level.toUpperCase()} (Score: ${result.risk.score}/100)`, margin + 15, cursorY + 22);
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(9);
                doc.setTextColor(71, 85, 105);
                doc.text(result.risk.reason, margin + 15, cursorY + 38, { maxWidth: maxLineWidth - 30 });
                cursorY += 70;

                // Summary
                checkPageBreak(50);
                doc.setFont('helvetica', 'bold');
                doc.setFontSize(13);
                doc.setTextColor(15, 23, 42);
                doc.text('Executive Summary', margin, cursorY);
                cursorY += 18;
                doc.setFont('helvetica', 'normal');
                doc.setFontSize(10);
                doc.setTextColor(30, 41, 59);
                const summaryLines = doc.splitTextToSize(result.summary, maxLineWidth);
                doc.text(summaryLines, margin, cursorY);
                cursorY += summaryLines.length * 14 + 16;

                // Suspicious Indicators (Findings)
                if (result.findings.length > 0) {
                  checkPageBreak(40);
                  doc.setFont('helvetica', 'bold');
                  doc.setFontSize(13);
                  doc.setTextColor(15, 23, 42);
                  doc.text(`Suspicious Indicators (${result.findings.length})`, margin, cursorY);
                  cursorY += 18;

                  for (const f of result.findings) {
                    checkPageBreak(80);
                    doc.setFont('helvetica', 'bold');
                    doc.setFontSize(11);
                    doc.setTextColor(185, 28, 28); // red-700
                    doc.text(`[${f.id}] ${f.title} (${f.severity.toUpperCase()}, +${f.appliedPoints} pts)`, margin, cursorY);
                    cursorY += 14;

                    doc.setFont('helvetica', 'italic');
                    doc.setFontSize(9);
                    doc.setTextColor(71, 85, 105);
                    doc.text(`Supporting Quote: "${f.excerpt}"`, margin + 10, cursorY, { maxWidth: maxLineWidth - 10 });
                    cursorY += 14;

                    doc.setFont('helvetica', 'normal');
                    doc.setFontSize(9.5);
                    doc.setTextColor(30, 41, 59);
                    const expLines = doc.splitTextToSize(`Explanation: ${f.explanation}`, maxLineWidth - 10);
                    doc.text(expLines, margin + 10, cursorY);
                    cursorY += expLines.length * 13 + 4;

                    const actLines = doc.splitTextToSize(`Recommended Action: ${f.recommendedAction}`, maxLineWidth - 10);
                    doc.text(actLines, margin + 10, cursorY);
                    cursorY += actLines.length * 13 + 12;
                  }
                }

                // Observed Evidence
                if (result.observedEvidence.length > 0) {
                  checkPageBreak(40);
                  doc.setFont('helvetica', 'bold');
                  doc.setFontSize(13);
                  doc.setTextColor(15, 23, 42);
                  doc.text(`Observed Evidence (${result.observedEvidence.length})`, margin, cursorY);
                  cursorY += 18;

                  for (const o of result.observedEvidence) {
                    checkPageBreak(40);
                    doc.setFont('helvetica', 'bold');
                    doc.setFontSize(10);
                    doc.setTextColor(15, 23, 42);
                    doc.text(`[${o.id}] Category: ${o.category}`, margin, cursorY);
                    cursorY += 14;
                    doc.setFont('helvetica', 'normal');
                    doc.setFontSize(9.5);
                    doc.setTextColor(30, 41, 59);
                    const factLines = doc.splitTextToSize(`Fact: ${o.fact}`, maxLineWidth - 10);
                    doc.text(factLines, margin + 10, cursorY);
                    cursorY += factLines.length * 13 + 8;
                  }
                }

                // Embedded URLs
                if (result.embeddedUrls.length > 0) {
                  checkPageBreak(40);
                  doc.setFont('helvetica', 'bold');
                  doc.setFontSize(13);
                  doc.setTextColor(15, 23, 42);
                  doc.text(`Embedded URL Intelligence (${result.embeddedUrls.length})`, margin, cursorY);
                  cursorY += 18;

                  for (const u of result.embeddedUrls) {
                    checkPageBreak(30);
                    doc.setFont('helvetica', 'normal');
                    doc.setFontSize(9.5);
                    doc.setTextColor(30, 41, 59);
                    const urlText = `• ${u.url} (Hostname: ${u.hostname || 'N/A'} — Risk: ${u.riskLevel.toUpperCase()} ${u.riskScore}/100)`;
                    const urlLines = doc.splitTextToSize(urlText, maxLineWidth);
                    doc.text(urlLines, margin, cursorY);
                    cursorY += urlLines.length * 13 + 6;
                  }
                }

                // Recommended Actions
                if (result.recommendedActions.length > 0) {
                  checkPageBreak(40);
                  doc.setFont('helvetica', 'bold');
                  doc.setFontSize(13);
                  doc.setTextColor(15, 23, 42);
                  doc.text('Recommended Next Steps', margin, cursorY);
                  cursorY += 18;

                  for (const action of result.recommendedActions) {
                    checkPageBreak(25);
                    doc.setFont('helvetica', 'normal');
                    doc.setFontSize(9.5);
                    doc.setTextColor(30, 41, 59);
                    const actLines = doc.splitTextToSize(`• ${action}`, maxLineWidth);
                    doc.text(actLines, margin, cursorY);
                    cursorY += actLines.length * 13 + 4;
                  }
                }

                // Save PDF
                doc.save(`RedFlag-AI-Report-${result.id}.pdf`);
              } catch (err) {
                console.error('PDF generation failed:', err);
                alert('Failed to generate PDF. Please use Copy Report instead.');
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E2D4A] bg-[#0D1422] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-[#2E436A] hover:text-white cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>{t.results.downloadPdf || 'Download PDF'}</span>
          </button>
        </div>
      </div>

      {/* Prompt-injection advisory banner (neutral security notice) */}
      {result.promptInjectionWarning && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 flex items-start gap-3"
        >
          <ShieldAlert className="h-5 w-5 text-red-400 mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <h2 className="text-sm font-semibold text-red-300">
              {t.results.injectionBannerTitle}
            </h2>
            <p className="mt-1 text-xs text-red-100/90 leading-relaxed">
              {result.promptInjectionWarning}
            </p>
          </div>
        </div>
      )}

      {/* Executive Summary Card */}
      <section
        id="sec-summary"
        className="print-surface rounded-xl border border-[#1E2D4A] bg-[#0D1422] p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 flex justify-center md:border-e md:border-[#1E2D4A] md:pe-6">
            <RiskGauge
              score={result.risk.score}
              level={result.risk.level}
              levelLabel={t.riskLevels[result.risk.level]}
              caption={t.results.scoreLabel}
            />
          </div>

          <div className="md:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400 print-muted">
              <CatIcon className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
              <span>{t.categories[result.category]}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{result.risk.methodologyVersion}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{result.model}</span>
            </div>

            <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
              {result.summary}
            </p>

            <p className="text-sm text-slate-300 leading-relaxed">
              {result.risk.reason}
            </p>

            <p className="text-xs text-slate-400 print-muted">
              {result.risk.disclaimer}
            </p>

            {result.validationAudit.discardedQuotes > 0 && (
              <div className="flex items-start gap-2 text-xs text-amber-300 pt-1">
                <AlertTriangle className="h-3.5 w-3.5 mt-0.5 shrink-0" aria-hidden="true" />
                <span>
                  <span className="font-mono tabular-nums">{result.validationAudit.discardedQuotes}</span>{' '}
                  {t.results.discardedQuotesNote}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Validation audit line */}
        <div className="mt-6 pt-5 border-t border-[#1E2D4A] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
          <span className="font-medium text-slate-200">{t.results.auditTitle}</span>
          <span>
            {t.results.auditFacts}:{' '}
            <strong className="font-mono tabular-nums text-slate-200">
              {result.validationAudit.observedAccepted}/{result.validationAudit.observedSubmitted}
            </strong>
          </span>
          <span>
            {t.results.auditFindings}:{' '}
            <strong className="font-mono tabular-nums text-slate-200">
              {result.validationAudit.findingsAccepted}/{result.validationAudit.findingsSubmitted}
            </strong>
          </span>
          <span>
            {t.results.auditRejected}:{' '}
            <strong className="font-mono tabular-nums text-slate-200">
              {result.validationAudit.discardedQuotes}
            </strong>
          </span>
          <span>
            {t.results.auditScript}:{' '}
            <strong className="font-mono text-slate-200">
              {result.validationAudit.detectedScript}
            </strong>
          </span>
        </div>

        {/* Collapsible deterministic score breakdown */}
        <div className="mt-5 pt-4 border-t border-[#1E2D4A]">
          <button
            type="button"
            onClick={() => setBreakdownOpen((o) => !o)}
            aria-expanded={breakdownOpen}
            className="inline-flex items-center gap-2 text-xs font-medium text-sky-400 hover:text-sky-300 cursor-pointer"
          >
            <Calculator className="h-4 w-4" aria-hidden="true" />
            <span>{t.results.scoreBreakdownToggle}</span>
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
                  {result.risk.breakdown.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-3 text-slate-400">
                        {t.results.findingsEmpty}
                      </td>
                    </tr>
                  ) : (
                    result.risk.breakdown.map((row) => (
                      <tr key={row.findingId} className="text-slate-200">
                        <td className="py-2.5 pe-3">
                          <span className="font-mono text-slate-400 me-1.5">{row.findingId}</span>
                          {row.title}
                        </td>
                        <td className="py-2.5 px-3 font-mono text-slate-400">{row.family}</td>
                        <td className="py-2.5 px-3 text-end font-mono tabular-nums">{row.baseWeight}</td>
                        <td className="py-2.5 px-3 text-end font-mono tabular-nums">{row.severityMultiplier}×</td>
                        <td className="py-2.5 px-3 text-end font-mono tabular-nums font-semibold text-white">
                          +{row.appliedPoints}
                        </td>
                        <td className="py-2.5 ps-3 text-slate-400">{row.note}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-400">
                <span>
                  {t.results.rawSum}: <strong className="font-mono tabular-nums text-slate-200">{result.risk.rawSum}</strong>
                </span>
                <span>
                  {t.results.cappedSum}: <strong className="font-mono tabular-nums text-slate-200">{result.risk.cappedSum}</strong>
                </span>
                <span>
                  {t.results.missingPenalty}: <strong className="font-mono tabular-nums text-emerald-400">0</strong>
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Quick-jump section bar */}
      <nav aria-label="Report sections" className="no-print flex flex-wrap gap-1.5 border-b border-[#1E2D4A] pb-3">
        {tocLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className="rounded-md px-3 py-1.5 text-xs font-medium text-slate-400 hover:bg-[#111A2C] hover:text-white transition-colors whitespace-nowrap"
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Source Highlights + Embedded URLs */}
      <section id="sec-highlights" className="space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-white">{t.results.highlightHeading}</h2>
          <p className="mt-1 text-xs text-slate-400">{t.results.highlightHint}</p>
        </div>

        <HighlightedText
          text={result.originalText}
          findings={result.findings}
          activeFindingId={activeFindingId}
          onSelectFinding={handleSelectFinding}
        />

        {result.embeddedUrls.length > 0 && (
          <div className="rounded-xl border border-[#1E2D4A] bg-[#0B1120] p-4 space-y-3">
            <h3 className="text-xs font-semibold text-slate-200 flex items-center gap-2">
              <Link2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <span>{t.results.embeddedUrlsHeading}</span>
            </h3>
            <div className="space-y-2">
              {result.embeddedUrls.map((u) => {
                const st = RISK_STYLES[u.riskLevel];
                return (
                  <div
                    key={u.url}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-[#1E2D4A] bg-[#0D1422] px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-xs text-slate-200 truncate">{u.url}</div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[11px] text-slate-400">
                        <span className="font-mono">{u.hostname || 'invalid'}</span>
                        <span aria-hidden="true">·</span>
                        <span className={st.text}>
                          {t.riskLevels[u.riskLevel]} ({u.riskScore}/100)
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onInspectUrl(u.url)}
                      className="no-print inline-flex items-center gap-1.5 rounded-md border border-[#243658] bg-[#152036] px-3 py-1.5 text-xs font-medium text-sky-300 hover:border-sky-500/50 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{t.results.inspectUrlBtn}</span>
                      <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Suspicious Indicators */}
      <section id="sec-indicators" className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white">
          {t.results.findingsHeading}
          <span className="ms-2 font-mono text-sm font-normal text-slate-400 tabular-nums">
            ({result.findings.length})
          </span>
        </h2>

        {result.findings.length === 0 ? (
          <div className="rounded-xl border border-[#1E2D4A] bg-[#0D1422] p-6 flex items-center gap-3 text-sm text-emerald-300">
            <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{t.results.findingsEmpty}</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {result.findings.map((f) => {
              const Icon = INDICATOR_ICONS[f.indicatorType];
              const sev = SEVERITY_STYLES[f.severity];
              const isActive = activeFindingId === f.id;
              return (
                <article
                  key={f.id}
                  id={`finding-${f.id}`}
                  className={`print-surface rounded-xl border bg-[#0D1422] p-5 space-y-3.5 transition-colors ${
                    isActive ? 'border-sky-400 ring-1 ring-sky-400/50' : 'border-[#1E2D4A]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${sev.border} ${sev.bg} ${sev.text}`}>
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 text-xs">
                          <span className="font-mono text-slate-400">{f.id}</span>
                          <span aria-hidden="true" className="text-slate-600">·</span>
                          <span className={`font-semibold ${sev.text}`}>
                            {t.severities[f.severity]}
                          </span>
                          <span aria-hidden="true" className="text-slate-600">·</span>
                          <span className="font-mono tabular-nums text-slate-300">
                            +{f.appliedPoints}
                          </span>
                        </div>
                        <h3 className="mt-1 font-display text-base font-semibold text-white">
                          {f.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Exact verbatim excerpt */}
                  <div className="rounded-lg border border-[#1E2D4A] bg-[#070B14] px-3.5 py-2.5">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] text-slate-400">
                        {t.results.supportingQuote}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyQuote(f.id, f.excerpt)}
                        className="no-print inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white cursor-pointer"
                        title={t.results.copyQuote}
                      >
                        {copiedQuoteId === f.id ? (
                          <Check className="h-3 w-3 text-emerald-400" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>
                    </div>
                    <blockquote dir="auto" className="text-xs text-red-200 leading-relaxed break-words">
                      “<bdi>{f.excerpt}</bdi>”
                    </blockquote>
                  </div>

                  <div className="space-y-2 text-xs leading-relaxed">
                    <p className="text-slate-300">
                      <strong className="text-slate-100">{t.results.explanation}: </strong>
                      {f.explanation}
                    </p>
                    <p className="text-slate-300">
                      <strong className="text-slate-100">{t.results.whyItMatters}: </strong>
                      {f.whyItMatters}
                    </p>
                    <p className="text-sky-300">
                      <strong className="text-sky-200">{t.results.recommendedAction}: </strong>
                      {f.recommendedAction}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Observed Evidence */}
      <section id="sec-observed" className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white">
          {t.results.observedHeading}
          <span className="ms-2 font-mono text-sm font-normal text-slate-400 tabular-nums">
            ({result.observedEvidence.length})
          </span>
        </h2>

        {result.observedEvidence.length === 0 ? (
          <p className="text-sm text-slate-400">{t.results.observedEmpty}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.observedEvidence.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#1E2D4A] bg-[#0B1120] p-4 space-y-2"
              >
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-mono text-sky-400">{item.id}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.category.replaceAll('_', ' ')}</span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">{item.fact}</p>
                <p dir="auto" className="text-xs text-slate-400 break-words">
                  “<bdi>{item.excerpt}</bdi>”
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Unverified Claims & Missing Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section id="sec-unverified" className="rounded-xl border border-[#1E2D4A] bg-[#0D1422] p-6 space-y-3">
          <h2 className="font-display text-lg font-semibold text-white flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-400" aria-hidden="true" />
            <span>{t.results.unverifiedHeading}</span>
          </h2>
          {result.unverifiedClaims.length === 0 ? (
            <p className="text-sm text-slate-400">{t.results.unverifiedEmpty}</p>
          ) : (
            <ul className="space-y-3">
              {result.unverifiedClaims.map((c, idx) => (
                <li key={idx} className="border-t border-[#1E2D4A]/70 pt-3 first:border-t-0 first:pt-0 text-sm">
                  <p className="font-medium text-slate-100">{c.claim}</p>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed">{c.reason}</p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section id="sec-missing" className="rounded-xl border border-[#1E2D4A] bg-[#0D1422] p-6 space-y-3">
          <h2 className="font-display text-lg font-semibold text-white flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <span>{t.results.missingHeading}</span>
          </h2>
          {result.missingInformation.length === 0 ? (
            <p className="text-sm text-slate-400">{t.results.missingEmpty}</p>
          ) : (
            <ul className="space-y-2.5">
              {result.missingInformation.map((m, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sky-400 shrink-0" aria-hidden="true" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Recommended Actions & Legitimate Signals */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section id="sec-actions" className="rounded-xl border border-[#1E2D4A] bg-[#0D1422] p-6 space-y-3">
          <h2 className="font-display text-lg font-semibold text-white flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <span>{t.results.actionsHeading}</span>
          </h2>
          <ul className="space-y-2.5">
            {result.recommendedActions.map((action, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed">
                <CheckCircle2 className="h-4 w-4 mt-0.5 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>{action}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-[#1E2D4A] bg-[#0B1120] p-6 space-y-4">
          {result.legitimateSignals.length > 0 && (
            <div className="space-y-2.5">
              <h2 className="font-display text-base font-semibold text-white">
                {t.results.legitimateHeading}
              </h2>
              <ul className="space-y-2">
                {result.legitimateSignals.map((sig, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-emerald-300 leading-relaxed">
                    <ShieldCheck className="h-3.5 w-3.5 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{sig}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-2 pt-2 border-t border-[#1E2D4A] first:border-t-0 first:pt-0">
            <h2 className="font-display text-base font-semibold text-white">
              {t.results.limitationsHeading}
            </h2>
            <ul className="space-y-1.5">
              {result.analysisLimitations.map((lim, idx) => (
                <li key={idx} className="text-xs text-slate-400 leading-relaxed">
                  · {lim}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
