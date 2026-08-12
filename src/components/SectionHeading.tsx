import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import type { Accent } from './Accent';
import { accentHex } from './Accent';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  accent?: Accent;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  accent = 'cyan',
  align = 'center',
}: SectionHeadingProps) {
  const color = accentHex[accent];
  const alignClass = align === 'center' ? 'mx-auto text-center' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignClass}`}>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="font-mono text-xs tracking-[0.4em] uppercase mb-3"
        style={{ color }}
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className={`mt-5 h-[2px] w-24 ${align === 'center' ? 'mx-auto' : ''}`}
        style={{
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          boxShadow: `0 0 12px ${color}`,
        }}
      />
    </div>
  );
}
