import type { ReactNode } from 'react';
import type { Accent } from './Accent';
import { accentHex } from './Accent';

interface HudChipProps {
  label: string;
  value: ReactNode;
  accent?: Accent;
  icon?: ReactNode;
}

export function HudChip({ label, value, accent = 'cyan', icon }: HudChipProps) {
  const color = accentHex[accent];
  return (
    <div className="hud-corners relative flex items-center gap-2 px-3 py-1.5 glass">
      {icon && <span style={{ color }}>{icon}</span>}
      <span
        className="font-mono text-[10px] tracking-[0.25em] uppercase text-slate-400"
      >
        {label}
      </span>
      <span
        className="font-mono text-[10px] tracking-[0.2em] uppercase font-semibold"
        style={{ color, textShadow: `0 0 8px ${color}66` }}
      >
        {value}
      </span>
    </div>
  );
}
