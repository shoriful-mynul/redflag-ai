import { AlertTriangle, Lock, ShieldCheck } from 'lucide-react';
import type { IndicatorType } from '../../shared/types.ts';
import type { Translations } from '../data/i18n.ts';
import { LogoMark } from './Logo.tsx';

interface AboutPageProps {
  t: Translations;
}

const SCORING_TABLE: Array<{ type: IndicatorType; family: string; weight: number }> = [
  { type: 'credential_theft', family: 'credential_harvest', weight: 30 },
  { type: 'advance_fee_request', family: 'financial_extraction', weight: 28 },
  { type: 'unusual_payment_method', family: 'financial_extraction', weight: 22 },
  { type: 'deceptive_link', family: 'deceptive_link', weight: 22 },
  { type: 'sensitive_info_request', family: 'credential_harvest', weight: 20 },
  { type: 'impersonation', family: 'identity_deception', weight: 20 },
  { type: 'unrealistic_promise', family: 'offer_anomaly', weight: 16 },
  { type: 'artificial_urgency', family: 'urgency_pressure', weight: 14 },
  { type: 'suspicious_contact_channel', family: 'channel_anomaly', weight: 12 },
  { type: 'unsolicited_offer_anomaly', family: 'offer_anomaly', weight: 10 },
  { type: 'language_manipulation', family: 'urgency_pressure', weight: 8 },
];

export function AboutPage({ t }: AboutPageProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-12 space-y-10">
      <div className="flex items-start gap-4 max-w-3xl">
        <LogoMark className="h-12 w-12 shrink-0 mt-1" />
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {t.about.heading}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-400 leading-relaxed">
            {t.about.subtitle}
          </p>
        </div>
      </div>

      {/* Mission */}
      <section className="rounded-xl border border-[#1E2D4A] bg-[#0D1422] p-6 sm:p-8 space-y-3">
        <h2 className="font-display text-xl font-bold text-white">{t.about.missionTitle}</h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-4xl">
          {t.about.missionBody}
        </p>
      </section>

      {/* Transparent scoring table */}
      <section className="rounded-xl border border-[#1E2D4A] bg-[#0D1422] p-6 sm:p-8 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-white">{t.about.scoringTitle}</h2>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed max-w-4xl">
            {t.about.scoringBody}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-start border-collapse">
            <thead>
              <tr className="border-b border-[#1E2D4A] text-slate-400">
                <th className="py-2.5 pe-4 text-start font-medium">{t.about.colIndicator}</th>
                <th className="py-2.5 px-4 text-start font-medium">{t.about.colFamily}</th>
                <th className="py-2.5 px-4 text-end font-medium">{t.about.colWeight}</th>
                <th className="py-2.5 ps-4 text-start font-medium">{t.about.colMeaning}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E2D4A]/60">
              {SCORING_TABLE.map((row) => (
                <tr key={row.type} className="text-slate-200">
                  <td className="py-3 pe-4 font-mono text-xs text-white whitespace-nowrap">
                    {row.type}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-400 whitespace-nowrap">
                    {row.family}
                  </td>
                  <td className="py-3 px-4 text-end font-mono tabular-nums font-semibold text-sky-400">
                    {row.weight}
                  </td>
                  <td className="py-3 ps-4 text-xs text-slate-300 leading-relaxed">
                    {t.about.indicatorDescriptions[row.type]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="pt-2 text-xs text-slate-400">{t.about.multipliersNote}</p>
      </section>

      {/* Privacy & Limitations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="rounded-xl border border-[#1E2D4A] bg-[#0B1120] p-6 space-y-4">
          <h2 className="font-display text-lg font-semibold text-white flex items-center gap-2">
            <Lock className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <span>{t.about.privacyTitle}</span>
          </h2>
          <ul className="space-y-2.5">
            {t.about.privacyItems.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                <ShieldCheck className="h-4 w-4 mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-[#1E2D4A] bg-[#0B1120] p-6 space-y-4">
          <h2 className="font-display text-lg font-semibold text-white flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-400" aria-hidden="true" />
            <span>{t.about.limitationsTitle}</span>
          </h2>
          <ul className="space-y-2.5">
            {t.about.limitationsItems.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber-400 shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
