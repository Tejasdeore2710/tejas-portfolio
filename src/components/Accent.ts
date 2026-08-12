export type Accent = 'cyan' | 'purple' | 'green' | 'pink';

export const accentHex: Record<Accent, string> = {
  cyan: '#22d3ee',
  purple: '#a855f7',
  green: '#4ade80',
  pink: '#f472b6',
};

export const accentText: Record<Accent, string> = {
  cyan: 'text-neon-cyan',
  purple: 'text-neon-purple',
  green: 'text-neon-green',
  pink: 'text-pink-400',
};

export const accentBorder: Record<Accent, string> = {
  cyan: 'border-neon-cyan/40',
  purple: 'border-neon-purple/40',
  green: 'border-neon-green/40',
  pink: 'border-pink-400/40',
};

export const accentShadow: Record<Accent, string> = {
  cyan: 'shadow-neon-cyan',
  purple: 'shadow-neon-purple',
  green: 'shadow-neon-green',
  pink: 'shadow-[0_0_20px_rgba(244,114,182,0.35)]',
};

export const accentGlow: Record<Accent, string> = {
  cyan: 'rgba(34, 211, 238, 0.5)',
  purple: 'rgba(168, 85, 247, 0.5)',
  green: 'rgba(74, 222, 128, 0.5)',
  pink: 'rgba(244, 114, 182, 0.5)',
};

export const accentGradient: Record<Accent, string> = {
  cyan: 'from-neon-cyan/20 to-transparent',
  purple: 'from-neon-purple/20 to-transparent',
  green: 'from-neon-green/20 to-transparent',
  pink: 'from-pink-400/20 to-transparent',
};
