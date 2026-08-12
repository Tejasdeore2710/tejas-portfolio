import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Sparkles } from 'lucide-react';
import { SectionWrapper } from '@/components/SectionWrapper';
import { SectionHeading } from '@/components/SectionHeading';
import { NeonButton } from '@/components/NeonButton';
import { profile } from '@/data/profile';

export function Education() {
  return (
    <SectionWrapper id="education">
      <SectionHeading
       eyebrow="EDUCATION"
       title={<>ACADEMIC <span className="neon-purple-text">BACKGROUND</span></>}
        accent="purple"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
        className="hud-corners glass relative mx-auto mt-10 max-w-2xl overflow-hidden p-8 text-center"
      >
        <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-neon-purple/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-neon-cyan/20 blur-3xl" />

        <div className="relative">
          <span className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full border-2 border-neon-purple/50 bg-neon-purple/10 text-neon-purple shadow-neon-purple">
            <GraduationCap className="h-8 w-8" />
          </span>

          <h3 className="font-display text-2xl font-bold text-white">
            B.Tech Computer Engineering
          </h3>

          <div className="mt-3 flex items-center justify-center gap-4 font-mono text-[11px] tracking-[0.2em] uppercase text-slate-400">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" /> Graduation: 2026
            </span>
            <span className="flex items-center gap-1.5 text-neon-green">
              <Sparkles className="h-3.5 w-3.5" /> College : R. C. Patel Institute of Technology
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            {profile.education}
          </p>
        </div>
      </motion.div>

      {/* Resume CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="hud-corners glass-strong relative mx-auto mt-8 max-w-2xl overflow-hidden p-8 text-center"
      >
        <h3 className="font-display text-2xl font-black tracking-tight text-white sm:text-3xl">
          READY FOR THE NEXT <span className="neon-cyan-text">OPPORTUNITY?</span>
        </h3>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
          Looking for opportunities where I can build scalable software, solve real-world problems and work with modern technologies.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <NeonButton href={profile.resumeUrl} accent="cyan" icon="download">
            Download Resume
          </NeonButton>
          <NeonButton href="#contact" accent="green" variant="outline">
            Contact Me
          </NeonButton>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
