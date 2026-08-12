import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { SectionWrapper } from '@/components/SectionWrapper';
import { SectionHeading } from '@/components/SectionHeading';
import { experiences } from '@/data/experience';
import type { Accent } from '@/components/Accent';
import { accentHex } from '@/components/Accent';

export function Experience() {
  return (
    <SectionWrapper id="experience">
      <SectionHeading
        eyebrow="EXPERIENCE"
       title={
  <>
    PROFESSIONAL <span className="neon-cyan-text">EXPERIENCE</span>
  </>
}
        accent="cyan"
      />

      <div className="relative mt-12">
        {/* vertical line */}
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-neon-cyan/60 via-neon-purple/40 to-transparent md:left-1/2 md:-translate-x-1/2" />

        <ul className="space-y-10">
          {experiences.map((exp, i) => {
            const color = accentHex[exp.accent as Accent];
            const isLeft = i % 2 === 0;
            return (
              <li
                key={exp.company}
                className="relative md:grid md:grid-cols-2 md:gap-8"
              >
                {/* checkpoint */}
                <motion.span
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="absolute left-4 top-2 z-10 grid h-7 w-7 -translate-x-1/2 place-items-center rounded-full border bg-base-900 md:left-1/2"
                  style={{ borderColor: color, boxShadow: `0 0 14px ${color}99` }}
                >
                  <Briefcase className="h-3.5 w-3.5" style={{ color }} />
                </motion.span>

                <motion.div
                  initial={{ opacity: 0, x: isLeft ? -30 : 30, y: 10 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6 }}
                  className={`hud-corners glass ml-12 p-5 md:ml-0 ${
                    isLeft ? 'md:col-start-1 md:text-right' : 'md:col-start-2'
                  }`}
                >
                  <div
                    className={`flex flex-wrap items-center gap-2 ${
                      isLeft ? 'md:justify-end' : ''
                    }`}
                  >
                    <span
                      className="font-mono text-[10px] tracking-[0.25em] uppercase"
                      style={{ color }}
                    >
                      {exp.role}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-base font-bold text-white">
                    {exp.company}
                  </h3>
                  <div
                    className={`mt-2 flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase text-slate-400 ${
                      isLeft ? 'md:justify-end' : ''
                    }`}
                  >
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> EXPERIENCE
                    </span>
                  </div>

                  <div
                    className={`mt-4 flex flex-wrap gap-1.5 ${
                      isLeft ? 'md:justify-end' : ''
                    }`}
                  >
                    {exp.points.map((pt) => (
                      <span
                        key={pt}
                        className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] tracking-wider text-slate-300"
                      >
                        {pt}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </li>
            );
          })}
        </ul>
      </div>
    </SectionWrapper>
  );
}
