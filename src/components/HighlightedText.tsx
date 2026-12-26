import type { VerifiedFinding } from '../../shared/types.ts';
import { SEVERITY_STYLES } from './ThreatIcons.tsx';

interface HighlightedTextProps {
  text: string;
  findings: VerifiedFinding[];
  activeFindingId: string | null;
  onSelectFinding: (id: string) => void;
}

interface Segment {
  text: string;
  finding?: VerifiedFinding;
}

export function HighlightedText({
  text,
  findings,
  activeFindingId,
  onSelectFinding,
}: HighlightedTextProps) {
  const valid = findings
    .filter(
      (f) =>
        f.span &&
        f.span.start >= 0 &&
        f.span.end > f.span.start &&
        f.span.end <= text.length
    )
    .sort((a, b) => {
      if (a.span.start !== b.span.start) return a.span.start - b.span.start;
      return b.span.end - a.span.end;
    });

  const segments: Segment[] = [];
  let cursor = 0;

  for (const finding of valid) {
    if (finding.span.start < cursor) continue; // skip overlapping span cleanly
    if (finding.span.start > cursor) {
      segments.push({ text: text.slice(cursor, finding.span.start) });
    }
    segments.push({
      text: text.slice(finding.span.start, finding.span.end),
      finding,
    });
    cursor = finding.span.end;
  }

  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor) });
  }

  return (
    <div
      dir="auto"
      className="rounded-lg bg-[#070B14] border border-[#1E2D4A] p-4 sm:p-5 text-sm leading-relaxed text-slate-200 whitespace-pre-wrap break-words"
    >
      {segments.map((seg, idx) => {
        if (!seg.finding) {
          return <span key={idx}>{seg.text}</span>;
        }
        const f = seg.finding;
        const sty = SEVERITY_STYLES[f.severity];
        const isActive = activeFindingId === f.id;
        return (
          <button
            key={`${f.id}-${idx}`}
            type="button"
            onClick={() => onSelectFinding(f.id)}
            title={`${f.id}: ${f.title}`}
            className={`inline text-start rounded px-1 py-0.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${sty.mark} ${
              isActive ? 'ring-2 ring-white/80' : 'hover:brightness-110'
            }`}
          >
            <bdi>{seg.text}</bdi>
            <span className="ms-1 font-mono text-[10px] opacity-80 align-baseline">
              [{f.id}]
            </span>
          </button>
        );
      })}
    </div>
  );
}
