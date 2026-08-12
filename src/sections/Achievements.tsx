import { motion } from 'framer-motion';
import {
  CloudCog, Coffee, FileCode2, Rocket, Layers, GraduationCap, MessageSquareCode,
  Award, type LucideIcon,
} from 'lucide-react';
import { SectionWrapper } from '@/components/SectionWrapper';
import { SectionHeading } from '@/components/SectionHeading';
import { achievements } from '@/data/achievements';
import type { Accent } from '@/components/Accent';
import { accentHex } from '@/components/Accent';

const iconMap: Record<string, LucideIcon> = {
  CloudCog, Coffee, FileCode2, Rocket, Layers, GraduationCap, MessageSquareCode,
};

export function Achievements() {
  return (
    <SectionWrapper id="achievements">
      <SectionHeading
        eyebrow="ACHIEVEMENTS"
        title={<>KEY <span className="neon-green-text">ACHIEVEMENTS</span></>}
        accent="green"
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => {
          const Icon = iconMap[a.icon] ?? Award;
          const color = accentHex[a.accent as Accent];
          return (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.06, type: 'spring', stiffness: 200 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="hud-corners glass group relative flex flex-col items-center overflow-hidden p-5 text-center"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ boxShadow: `inset 0 0 30px ${color}33` }}
              />

              {/* aAchievement */}
              <motion.div
                whileHover={{ rotate: [0, -8, 8, 0] }}
                transition={{ duration: 0.5 }}
                className="relative mb-4 grid h-16 w-16 place-items-center rounded-full border-2"
                style={{
                  borderColor: color,
                  background: `${color}11`,
                  boxShadow: `0 0 20px ${color}55`,
                }}
              >
                <Icon className="h-7 w-7" style={{ color }} />
                <span
                  className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-base-900 font-mono text-[9px] font-bold"
                  style={{ color, border: `1px solid ${color}` }}
                >
                  ★
                </span>
              </motion.div>

              <h3 className="font-display text-sm font-bold leading-tight text-white">
                {a.title}
              </h3>

              <p className="mt-2 max-h-0 overflow-hidden text-xs leading-relaxed text-slate-300 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                {a.description}
              </p>

              <span
                className="mt-3 font-mono text-[9px] tracking-[0.25em] uppercase"
                style={{ color }}
              >
                VERIFIED
              </span>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
