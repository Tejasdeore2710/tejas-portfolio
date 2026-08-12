import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, Linkedin, Menu, X } from 'lucide-react';
import { navItems } from '@/data/nav';
import { profile } from '@/data/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useMediaQuery } from '@/hooks/useMediaQuery';

const sectionIds = navItems.map((n) => n.href.slice(1));

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed inset-x-0 top-0 z-[9000] transition-all duration-300 ${
          scrolled ? 'glass-strong border-b border-white/5' : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
          {/* Logo */}
          <a
           href="#home"
           className="group flex items-center gap-2 font-display text-lg font-bold tracking-widest text-white"
>
          <span className="grid h-8 w-8 place-items-center rounded border border-neon-cyan/50 bg-neon-cyan/10 text-neon-cyan shadow-neon-cyan">
    T
          </span>

          <span className="hidden sm:inline">
            {profile.handle}
          </span>
          </a>

          {/* Desktop nav */}
          {isDesktop && (
            <ul className="flex items-center gap-1">
              {navItems.map((item) => {
                const id = item.href.slice(1);
                const isActive = active === id;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={`relative px-3 py-2 font-mono text-xs tracking-[0.2em] uppercase transition-colors ${
                        isActive ? 'text-neon-cyan' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-x-1 -bottom-0.5 h-[2px] bg-neon-cyan"
                          style={{ boxShadow: '0 0 10px rgba(34,211,238,0.8)' }}
                          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          )}

          {/* Right icons */}
          <div className="flex items-center gap-2">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid h-9 w-9 place-items-center rounded border border-white/10 text-slate-300 transition-all hover:border-neon-cyan/50 hover:text-neon-cyan hover:shadow-neon-cyan"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid h-9 w-9 place-items-center rounded border border-white/10 text-slate-300 transition-all hover:border-neon-purple/50 hover:text-neon-purple hover:shadow-neon-purple"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            {!isDesktop && (
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label="Toggle menu"
                aria-expanded={open}
                className="grid h-9 w-9 place-items-center rounded border border-white/10 text-slate-200"
              >
                {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            )}
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && !isDesktop && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[8500] flex flex-col items-center justify-center gap-3 bg-base-900/95 backdrop-blur-xl"
          >
            <div className="absolute inset-0 grid-bg opacity-30" />
            {navItems.map((item, i) => {
              const id = item.href.slice(1);
              const isActive = active === id;
              return (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className={`relative font-display text-2xl font-bold tracking-[0.2em] ${
                    isActive ? 'text-neon-cyan' : 'text-slate-200'
                  }`}
                >
                  {item.label}
                </motion.a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
