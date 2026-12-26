import type { RiskLevel } from '../../shared/types.ts';
import { RISK_STYLES } from './ThreatIcons.tsx';

interface RiskGaugeProps {
  score: number;
  level: RiskLevel;
  levelLabel: string;
  caption: string;
  size?: number;
}

export function RiskGauge({
  score,
  level,
  levelLabel,
  caption,
  size = 176,
}: RiskGaugeProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const style = RISK_STYLES[level];
  const Icon = style.icon;
  const strokeWidth = 10;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset =
    level === 'insufficient_evidence'
      ? circumference
      : circumference - (clamped / 100) * circumference;

  const ticks = [0, 25, 50, 75];

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          role="img"
          aria-label={`${levelLabel}: ${level === 'insufficient_evidence' ? 'N/A' : `${clamped} out of 100`}`}
        >
          {/* Base track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#1E2D4A"
            strokeWidth={strokeWidth}
          />
          {/* Subtle threshold ticks */}
          {ticks.map((t) => {
            const angle = (t / 100) * 2 * Math.PI;
            const rInner = radius - 9;
            const rOuter = radius + 9;
            const x1 = size / 2 + rInner * Math.cos(angle);
            const y1 = size / 2 + rInner * Math.sin(angle);
            const x2 = size / 2 + rOuter * Math.cos(angle);
            const y2 = size / 2 + rOuter * Math.sin(angle);
            return (
              <line
                key={t}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#334A73"
                strokeWidth={1.5}
              />
            );
          })}
          {/* Score arc */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={style.stroke}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="transition-all duration-700 ease-out"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-3">
          <div className={`font-mono tabular-nums text-4xl font-semibold tracking-tight ${style.text}`}>
            {level === 'insufficient_evidence' ? '—' : clamped}
          </div>
          <div className="text-[11px] font-mono tabular-nums text-slate-400 mt-0.5">
            {level === 'insufficient_evidence' ? 'N/A' : '/ 100'}
          </div>
        </div>
      </div>

      {/* Unboxed semantic risk label with icon */}
      <div className={`mt-3 flex items-center gap-1.5 text-sm font-semibold ${style.text}`}>
        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{levelLabel}</span>
      </div>
      <p className="mt-1 text-xs text-slate-400 text-center max-w-[220px]">{caption}</p>

      {/* Band scale bar */}
      <div className="mt-3 w-full max-w-[200px]" aria-hidden="true">
        <div className="grid grid-cols-4 gap-1 h-1.5">
          <div className={`rounded-sm ${level === 'low' ? 'bg-emerald-500' : 'bg-emerald-500/20'}`} />
          <div className={`rounded-sm ${level === 'medium' ? 'bg-amber-500' : 'bg-amber-500/20'}`} />
          <div className={`rounded-sm ${level === 'high' ? 'bg-orange-500' : 'bg-orange-500/20'}`} />
          <div className={`rounded-sm ${level === 'critical' ? 'bg-red-500' : 'bg-red-500/20'}`} />
        </div>
        <div className="mt-1 flex justify-between text-[10px] font-mono tabular-nums text-slate-500">
          <span>0</span>
          <span>25</span>
          <span>50</span>
          <span>75</span>
          <span>100</span>
        </div>
      </div>
    </div>
  );
}
