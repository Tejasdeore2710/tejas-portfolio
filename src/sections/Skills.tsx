import { motion } from 'framer-motion';
import {
  Code2,
  Layout,
  Server,
  Database,
  BrainCircuit,
  Wrench,
  Cloud,
  type LucideIcon,
} from 'lucide-react';

import { SectionWrapper } from '@/components/SectionWrapper';
import { SectionHeading } from '@/components/SectionHeading';
import { skillCategories, type SkillLevel } from '@/data/skills';
import type { Accent } from '@/components/Accent';
import { accentHex } from '@/components/Accent';

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Layout,
  Server,
  Database,
  BrainCircuit,
  Wrench,
  Cloud,
};

const levelStyles: Record<
  SkillLevel,
  { color: string; label: string }
> = {
  CORE: {
    color: '#22d3ee',
    label: 'CORE',
  },
  'WORKING KNOWLEDGE': {
    color: '#a855f7',
    label: 'WORKING',
  },
  FAMILIAR: {
    color: '#4ade80',
    label: 'FAMILIAR',
  },
};

export function Skills() {
  return (
    <SectionWrapper id="skills">
      <SectionHeading
        eyebrow="SKILL TREE"
        title={
          <>
            SKILL <span className="neon-purple-text">TREE</span>
          </>
        }
        accent="purple"
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat, i) => {
          const Icon = iconMap[cat.icon] ?? Code2;
          const color = accentHex[cat.accent as Accent];

          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.5,
                delay: i * 0.05,
              }}
              whileHover={{ y: -4 }}
              className="hud-corners glass group relative overflow-hidden p-5"
            >
              {/* Hover Glow */}
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: color }}
              />

              {/* Category Header */}
              <div className="mb-4 flex items-center gap-3">
                <span
                  className="grid h-10 w-10 place-items-center rounded border"
                  style={{
                    borderColor: `${color}55`,
                    background: `${color}11`,
                    color,
                  }}
                >
                  <Icon className="h-5 w-5" />
                </span>

                <h3
                  className="font-display text-sm font-bold tracking-[0.2em] uppercase"
                  style={{ color }}
                >
                  {cat.title}
                </h3>
              </div>

              {/* Skills */}
              <ul className="space-y-2">
                {cat.skills.map((skill, j) => {
                  const lvl = levelStyles[skill.level];

                  return (
                    <motion.li
                      key={skill.name}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{
                        opacity: 1,
                        x: 0,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.04 * j,
                      }}
                      className="group/skill relative flex items-center justify-between rounded border border-white/5 bg-white/[0.02] px-3 py-2 transition-all hover:border-white/15 hover:bg-white/[0.05]"
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{
                            background: lvl.color,
                            boxShadow: `0 0 8px ${lvl.color}`,
                          }}
                        />

                        <span className="font-mono text-sm text-slate-200">
                          {skill.name}
                        </span>
                      </span>

                      <span
                        className="font-mono text-[9px] tracking-[0.15em] uppercase opacity-0 transition-opacity duration-300 group-hover/skill:opacity-100"
                        style={{ color: lvl.color }}
                      >
                        {lvl.label}
                      </span>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>
          );
        })}
      </div>

      {/* Skill Level Legend */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        {(
          ['CORE', 'WORKING KNOWLEDGE', 'FAMILIAR'] as SkillLevel[]
        ).map((lvl) => {
          const l = levelStyles[lvl];

          return (
            <span
              key={lvl}
              className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-slate-400"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  background: l.color,
                  boxShadow: `0 0 8px ${l.color}`,
                }}
              />

              {lvl}
            </span>
          );
        })}
      </div>
    </SectionWrapper>
  );
}