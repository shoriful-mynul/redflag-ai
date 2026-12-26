import { useState } from 'react';
import { AlertTriangle, CheckSquare, RotateCcw, Square } from 'lucide-react';
import type { Language } from '../../shared/types.ts';
import type { Translations } from '../data/i18n.ts';
import { SAFETY_TOPICS } from '../data/safetyContent.ts';

interface SafetyCenterProps {
  language: Language;
  t: Translations;
}

export function SafetyCenter({ language, t }: SafetyCenterProps) {
  const [activeId, setActiveId] = useState(SAFETY_TOPICS[0].id);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const topic = SAFETY_TOPICS.find((item) => item.id === activeId) ?? SAFETY_TOPICS[0];
  const checklist = topic.checklist[language];
  const completedCount = checklist.filter((_, idx) => checked[`${topic.id}-${idx}`]).length;
  const pct = checklist.length > 0 ? Math.round((completedCount / checklist.length) * 100) : 0;

  const toggleItem = (idx: number) => {
    const key = `${topic.id}-${idx}`;
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetTopic = () => {
    setChecked((prev) => {
      const next = { ...prev };
      checklist.forEach((_, idx) => {
        delete next[`${topic.id}-${idx}`];
      });
      return next;
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-12 space-y-8">
      <div className="max-w-3xl">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
          {t.safety.heading}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-400 leading-relaxed">
          {t.safety.subtitle}
        </p>
      </div>

      {/* Interactive topic selector */}
      <div className="flex flex-wrap gap-2 border-b border-[#1E2D4A] pb-4">
        {SAFETY_TOPICS.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              aria-pressed={active}
              className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-red-600 text-white'
                  : 'border border-[#1E2D4A] bg-[#0D1422] text-slate-300 hover:border-[#2E436A] hover:text-white'
              }`}
            >
              {item.title[language]}
            </button>
          );
        })}
      </div>

      {/* Active topic panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 rounded-xl border border-[#1E2D4A] bg-[#0D1422] p-6 space-y-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              {topic.title[language]}
            </h2>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">
              {topic.summary[language]}
            </p>
          </div>

          <div className="pt-4 border-t border-[#1E2D4A] space-y-3">
            <h3 className="text-sm font-semibold text-amber-300 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.safety.warningSignsTitle}</span>
            </h3>
            <ul className="space-y-2.5">
              {topic.warningSigns[language].map((sign, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-400 shrink-0" aria-hidden="true" />
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interactive checklist */}
        <div className="lg:col-span-6 rounded-xl border border-[#1E2D4A] bg-[#0B1120] p-6 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-display text-lg font-semibold text-white">
              {t.safety.checklistTitle}
            </h3>
            <span className="font-mono tabular-nums text-xs text-slate-400">
              {completedCount}/{checklist.length} {t.safety.progressLabel}
            </span>
          </div>

          <div className="h-1.5 w-full rounded-full bg-[#152036] overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-200"
              style={{ width: `${pct}%` }}
            />
          </div>

          <ul className="space-y-2.5">
            {checklist.map((item, idx) => {
              const isDone = Boolean(checked[`${topic.id}-${idx}`]);
              return (
                <li key={idx}>
                  <button
                    type="button"
                    onClick={() => toggleItem(idx)}
                    aria-pressed={isDone}
                    className={`w-full flex items-start gap-3 rounded-lg border p-3.5 text-start text-sm transition-colors cursor-pointer ${
                      isDone
                        ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-100'
                        : 'border-[#1E2D4A] bg-[#0D1422] text-slate-200 hover:border-[#2E436A]'
                    }`}
                  >
                    {isDone ? (
                      <CheckSquare className="h-4 w-4 mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Square className="h-4 w-4 mt-0.5 shrink-0 text-slate-500" aria-hidden="true" />
                    )}
                    <span className={`leading-relaxed ${isDone ? 'line-through opacity-80' : ''}`}>
                      {item}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {completedCount > 0 && (
            <button
              type="button"
              onClick={resetTopic}
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.safety.resetChecklist}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
