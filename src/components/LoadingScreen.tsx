import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Terminal } from 'lucide-react';

const lines = [
  'INITIALIZING SYSTEM...',
  'LOADING PLAYER PROFILE...',
  'LOADING SKILLS...',
  'SYSTEM ONLINE ✓',
];

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timers: number[] = [];
    lines.forEach((_, i) => {
      timers.push(window.setTimeout(() => setStep(i + 1), 350 + i * 350));
    });
    timers.push(
      window.setTimeout(() => setDone(true), 350 + lines.length * 350 + 250)
    );
    timers.push(
      window.setTimeout(onDone, 350 + lines.length * 350 + 900)
    );
    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[10001] flex items-center justify-center bg-base-900"
        >
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute left-0 h-px w-full bg-neon-cyan/30 animate-scanline" />
          </div>

          <div className="relative w-[min(90vw,420px)]">
            <div className="mb-6 flex items-center gap-3">
              <Terminal className="h-6 w-6 text-neon-cyan" />
              <span className="font-display text-sm tracking-[0.4em] text-neon-cyan">
                TEJAS.DEV
              </span>
            </div>

            <div className="hud-corners glass-strong p-5 font-mono text-sm">
              {lines.map((line, i) => {
                const reached = step > i;
                const current = step === i;
                return (
                  <div
                    key={line}
                    className={`flex items-center gap-3 py-1.5 transition-all ${
                      reached || current ? 'opacity-100' : 'opacity-30'
                    }`}
                  >
                    {reached ? (
                      <CheckCircle2 className="h-4 w-4 text-neon-green" />
                    ) : (
                      <span className="h-4 w-4 rounded-full border border-slate-600" />
                    )}
                    <span
                      className={
                        reached
                          ? 'text-neon-green'
                          : current
                          ? 'text-neon-cyan'
                          : 'text-slate-500'
                      }
                    >
                      {line}
                    </span>
                    {current && !reached && (
                      <span className="ml-1 inline-block h-3 w-2 animate-pulse bg-neon-cyan" />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-slate-800">
              <motion.div
                className="h-full bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-green"
                initial={{ width: '0%' }}
                animate={{ width: `${(step / lines.length) * 100}%` }}
                transition={{ ease: 'easeOut', duration: 0.4 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
