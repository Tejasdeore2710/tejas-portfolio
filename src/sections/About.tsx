import { motion } from 'framer-motion';
import {
  Cpu,
  MapPin,
  Sparkles,
  GraduationCap,
} from 'lucide-react';

import { SectionWrapper } from '@/components/SectionWrapper';
import { SectionHeading } from '@/components/SectionHeading';
import { aboutStack, stats } from '@/data/profile';
import { accentHex } from '@/components/Accent';

const profileRows = [
  {
    label: 'NAME',
    value: 'Tejas Deore',
    icon: <Cpu className="h-3.5 w-3.5" />,
  },
  {
    label: 'ROLE',
    value: 'Java Full Stack Developer',
    icon: <Sparkles className="h-3.5 w-3.5" />,
  },
  {
    label: 'SPECIALIZATION',
    value: 'Full Stack Development + Generative AI',
    icon: <Cpu className="h-3.5 w-3.5" />,
  },
  {
    label: 'AVAILABILITY',
    value: 'Open to Software Developer Roles',
    icon: <Sparkles className="h-3.5 w-3.5" />,
  },
  {
    label: 'EDUCATION',
    value: 'B.Tech Computer Engineering — 2026 Graduate',
    icon: <GraduationCap className="h-3.5 w-3.5" />,
  },
];

export function About() {
  return (
    <SectionWrapper id="about">
      <SectionHeading
        eyebrow="PROFESSIONAL PROFILE"
        title={
          <>
            ABOUT <span className="neon-cyan-text">ME</span>
          </>
        }
        accent="cyan"
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">

        {/* Professional Profile */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="hud-corners glass relative p-6"
        >
          <div className="mb-5 flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-neon-cyan">
              // PROFESSIONAL PROFILE
            </span>

            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-500">
              PROFILE-2026
            </span>
          </div>

          <ul className="space-y-4">
            {profileRows.map((row, i) => (
              <motion.li
                key={row.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
                className="flex items-start gap-3 border-b border-white/5 pb-3"
              >
                <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded border border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan">
                  {row.icon}
                </span>

                <div>
                  <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-slate-500">
                    {row.label}
                  </p>

                  <p className="font-display text-sm font-semibold text-white sm:text-base">
                    {row.value}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>

          <div className="mt-4 flex items-center gap-2 text-neon-green">
            <MapPin className="h-3.5 w-3.5" />

            <span className="font-mono text-[10px] tracking-[0.25em] uppercase">
              BASED IN INDIA
            </span>
          </div>
        </motion.div>

        {/* Bio + Stats */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6"
        >

          {/* About */}
          <div className="hud-corners glass p-6">
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-neon-purple">
              // ABOUT
            </span>

            <p className="mt-3 text-base leading-relaxed text-slate-200 sm:text-lg">
              I am a Computer Engineering graduate and Java Full Stack
              Developer focused on building scalable web applications, REST
              APIs, and AI-powered solutions.
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              I have hands-on experience with Java, Spring Boot, React.js,
              Angular, SQL, and modern development tools, along with practical
              exposure to Generative AI and AI-powered application development.
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
              I enjoy solving real-world problems through clean, maintainable
              software and continuously improving my skills across full-stack
              development and AI.
            </p>

            {/* Technology Tags */}
            <div className="mt-5 flex flex-wrap gap-2">
              {aboutStack.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 * i }}
                  className="rounded border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] tracking-wider text-slate-200 transition-colors hover:border-neon-cyan/40 hover:text-neon-cyan"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {stats.map((s, i) => {
              const color = accentHex[s.accent];

              return (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className="hud-corners glass p-4 text-center"
                >
                  <p
                    className="font-display text-3xl font-black sm:text-4xl"
                    style={{
                      color,
                      textShadow: `0 0 14px ${color}66`,
                    }}
                  >
                    {s.value}
                  </p>

                  <p className="mt-1 font-mono text-[9px] tracking-[0.2em] uppercase text-slate-400">
                    {s.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}