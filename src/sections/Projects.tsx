import { motion } from 'framer-motion';
import { Github, ExternalLink, Crosshair } from 'lucide-react';
import { SectionWrapper } from '@/components/SectionWrapper';
import { SectionHeading } from '@/components/SectionHeading';
import { projects } from '@/data/projects';
import type { Accent } from '@/components/Accent';
import { accentHex } from '@/components/Accent';

export function Projects() {
  return (
    <SectionWrapper id="projects">
      <SectionHeading
        eyebrow="PROJECTS"
        title={<>PROJECTS <span className="neon-green-text">COMPLETED</span></>}
        accent="green"
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => {
          const color = accentHex[p.accent as Accent];
          return (
            <motion.article
              key={p.mission}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="hud-corners glass group relative flex flex-col overflow-hidden p-6"
            >
              {/* hover glow */}
              <div
                className="pointer-events-none absolute -left-12 -top-12 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                style={{ background: color }}
              />

              <div className="mb-3 flex items-center justify-between">
                <span
                  className="flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase"
                  style={{ color }}
                >
                  <Crosshair className="h-4 w-4" />
                  PROJECT {p.mission}
                </span>
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-500">
                  STATUS: COMPLETED
                </span>
              </div>

              <h3
                className="font-display text-lg font-bold leading-tight text-white sm:text-xl"
                style={{ textShadow: `0 0 12px ${color}22` }}
              >
                {p.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {p.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] tracking-wider text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-3 border-t border-white/5 pt-4">
                <a
                  href={p.githubUrl}
                  target={p.githubUrl !== '#' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-slate-300 transition-colors hover:text-neon-cyan"
                >
                  <Github className="h-3.5 w-3.5" /> GitHub
                </a>
                <span className="h-3 w-px bg-white/10" />
                <a
                  href={p.liveUrl}
                  target={p.liveUrl !== '#' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-slate-300 transition-colors hover:text-neon-green"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                </a>
              </div>
            </motion.article>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
