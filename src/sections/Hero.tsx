import { motion } from 'framer-motion';
import { Github, Radio, Zap } from 'lucide-react';
import { NeonButton } from '@/components/NeonButton';
import { HudChip } from '@/components/HudChip';
import { profile } from '@/data/profile';

const floatPositions = [
  {
    label: 'JAVA',
    top: '8%',
    left: '6%',
    accent: '#22d3ee',
    delay: 0,
  },
  {
    label: 'SPRING BOOT',
    top: '22%',
    left: '78%',
    accent: '#4ade80',
    delay: 0.6,
  },
  {
    label: 'REACT',
    top: '62%',
    left: '4%',
    accent: '#22d3ee',
    delay: 1.2,
  },
  {
    label: 'AI',
    top: '78%',
    left: '72%',
    accent: '#a855f7',
    delay: 1.8,
  },
  {
    label: 'REST APIs',
    top: '44%',
    left: '82%',
    accent: '#f472b6',
    delay: 2.4,
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut' as const,
    },
  },
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8"
    >
      {/* Background grid */}
      <div className="absolute inset-0 -z-10 grid-bg opacity-30" />

      {/* Purple ambient glow */}
      <div className="absolute left-1/2 top-1/3 -z-10 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-neon-purple/10 blur-[120px]" />

      {/* Cyan ambient glow */}
      <div className="absolute left-1/4 top-1/2 -z-10 h-[360px] w-[360px] -translate-y-1/2 rounded-full bg-neon-cyan/10 blur-[120px]" />

      {/* Floating technology chips */}
      {floatPositions.map((f) => (
        <motion.div
          key={f.label}
          className="pointer-events-none absolute hidden font-mono text-[10px] tracking-[0.3em] lg:block"
          style={{
            top: f.top,
            left: f.left,
            color: f.accent,
          }}
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -10, 0],
          }}
          transition={{
            opacity: {
              duration: 0.6,
              delay: f.delay,
            },
            scale: {
              duration: 0.6,
              delay: f.delay,
            },
            y: {
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: f.delay,
            },
          }}
        >
          <span
            className="hud-corners glass inline-block px-3 py-1.5"
            style={{
              color: f.accent,
              textShadow: `0 0 8px ${f.accent}66`,
              borderColor: `${f.accent}40`,
            }}
          >
            {f.label}
          </span>
        </motion.div>
      ))}

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]"
      >
        {/* =====================================================
            LEFT SIDE
        ====================================================== */}
        <div>
          <motion.div
            variants={item}
            className="mb-5 flex flex-wrap items-center gap-2"
          >
            <HudChip
              label="PROFILE"
              value="SOFTWARE DEVELOPER"
              accent="cyan"
            />

            <HudChip
              label="STATUS"
              value="AVAILABLE"
              accent="green"
              icon={<Radio className="h-3 w-3" />}
            />
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-4 flex flex-col gap-1.5"
          >
            <p className="font-display text-base font-semibold tracking-[0.25em] text-neon-cyan sm:text-lg">
              {profile.tagline}
            </p>

            <p className="font-display text-sm font-semibold tracking-[0.25em] text-neon-purple sm:text-base">
              {profile.secondaryTagline}
            </p>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {profile.description}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap gap-3"
          >
            <NeonButton href="#about" accent="cyan">
              Enter Portfolio
            </NeonButton>

            <NeonButton
              href={profile.githubUrl}
              external
              accent="purple"
              variant="outline"
              icon="arrow"
            >
              <Github className="h-4 w-4" />
              View GitHub
            </NeonButton>

            <NeonButton
              href={profile.resumeUrl}
              accent="green"
              variant="outline"
              icon="download"
            >
              Download Resume
            </NeonButton>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-8 flex items-center gap-3"
          >
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-slate-500">
              Available for:
            </span>

            <span className="hud-corners glass inline-flex items-center gap-2 px-3 py-1.5 font-mono text-[10px] tracking-[0.25em] uppercase text-neon-green">
              <Zap className="h-3 w-3" />

              {profile.availableFor}
            </span>
          </motion.div>
        </div>

        {/* =====================================================
            RIGHT SIDE - GAMING PROFILE PHOTO
        ====================================================== */}
        <motion.div
          variants={item}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          <DeveloperAvatar />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ============================================================
   GAMING DEVELOPER AVATAR
============================================================ */

function DeveloperAvatar() {
  return (
    <div className="relative h-full w-full">

      {/* =====================================================
          OUTER CYAN RING
      ====================================================== */}
      <motion.div
        className="absolute inset-0 rounded-full border border-neon-cyan/30"
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* =====================================================
          PURPLE RING
      ====================================================== */}
      <motion.div
        className="absolute inset-[8%] rounded-full border border-neon-purple/30"
        animate={{
          rotate: -360,
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* =====================================================
          INNER DASHED GREEN RING
      ====================================================== */}
      <motion.div
        className="absolute inset-[16%] rounded-full border border-dashed border-neon-green/25"
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* =====================================================
          PHOTO GLOW
      ====================================================== */}
      <motion.div
        className="absolute inset-[22%] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(34,211,238,0.35), rgba(168,85,247,0.25) 45%, transparent 75%)',
          filter: 'blur(25px)',
        }}
        animate={{
          scale: [1, 1.06, 1],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* =====================================================
          PHOTO CONTAINER
      ====================================================== */}
      <motion.div
        className="absolute inset-[24%] overflow-hidden rounded-full border-2 border-neon-cyan/70"
        style={{
          boxShadow:
            '0 0 25px rgba(34,211,238,0.45), 0 0 60px rgba(168,85,247,0.25), inset 0 0 25px rgba(34,211,238,0.2)',
        }}
        animate={{
          scale: [1, 1.015, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {/* Your gaming-theme portrait */}
        <img
          src="/tejas-gaming-portrait.png"
          alt="Tejas Deore - Java Full Stack Developer"
          className="h-full w-full object-cover"
        />

        {/* Cyan overlay */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(34,211,238,0.10), transparent 40%, rgba(168,85,247,0.15))',
          }}
        />

        {/* Scanline effect */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 h-[2px] bg-neon-cyan/40"
          animate={{
            top: ['0%', '100%'],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            boxShadow: '0 0 12px rgba(34,211,238,0.7)',
          }}
        />
      </motion.div>

      {/* =====================================================
          ORBITING NODES
      ====================================================== */}
      {/* {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i / 6) * Math.PI * 2;
        const radius = 46;

        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        const colors = [
          '#22d3ee',
          '#a855f7',
          '#4ade80',
          '#f472b6',
          '#22d3ee',
          '#a855f7',
        ];

        return (
          <motion.div
            key={i}
            className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background: colors[i],
              boxShadow: `0 0 12px ${colors[i]}`,
              x,
              y,
            }}
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        );
      })} */}

      {/* =====================================================
          REST API HUD CHIP
      ====================================================== */}
      <div className="absolute right-[-2%] top-[40%]">
        <HudChip
          label="SYSTEM"
          value="REST APIs"
          accent="pink"
        />
      </div>

      {/* =====================================================
          AI HUD CHIP
      ====================================================== */}
      <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2">
        <HudChip
          label="AI"
          value="GENAI"
          accent="purple"
        />
      </div>

      {/* =====================================================
          SPECIALIZATION HUD
      ====================================================== */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
        <HudChip
          label="SPECIALIZATION"
          value="FULL STACK + AI"
          accent="cyan"
        />
      </div>

      {/* =====================================================
          GRADUATION HUD
      ====================================================== */}
      <div className="absolute -top-2 right-0">
        <HudChip
          label="GRADUATION"
          value="2026"
          accent="purple"
        />
      </div>

      {/* =====================================================
          SPRING BOOT HUD
      ====================================================== */}
      <div className="absolute right-[7%] top-[8%]">
        <HudChip
          label="BACKEND"
          value="SPRING BOOT"
          accent="green"
        />
      </div>
    </div>
  );
}