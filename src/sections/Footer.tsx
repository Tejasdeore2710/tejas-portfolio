import { Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { profile } from '@/data/profile';

export function Footer() {
  return (
    <footer className="relative mt-10 border-t border-white/5 px-5 py-10 sm:px-8">
      <div className="absolute inset-0 -z-10 grid-bg opacity-20" />

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">

        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 font-display text-lg font-bold tracking-widest text-white"
        >
          <span className="grid h-8 w-8 place-items-center rounded border border-neon-cyan/50 bg-neon-cyan/10 text-neon-cyan shadow-neon-cyan">
            T
          </span>

          {profile.handle}
        </a>

        {/* Developer Message */}
        <p className="flex items-center gap-2 font-mono text-xs tracking-wider text-slate-400">
          <Terminal className="h-3.5 w-3.5 text-neon-green" />

          Built with React, TypeScript, Tailwind CSS and caffeine.
        </p>

        {/* Social Links */}
        <div className="flex items-center gap-3">

          {/* GitHub */}
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="grid h-9 w-9 place-items-center rounded border border-white/10 text-slate-300 transition-all hover:border-neon-cyan/50 hover:text-neon-cyan hover:shadow-neon-cyan"
          >
            <Github className="h-4 w-4" />
          </a>

          {/* LinkedIn */}
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="grid h-9 w-9 place-items-center rounded border border-white/10 text-slate-300 transition-all hover:border-neon-purple/50 hover:text-neon-purple hover:shadow-neon-purple"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          {/* Email */}
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="grid h-9 w-9 place-items-center rounded border border-white/10 text-slate-300 transition-all hover:border-neon-green/50 hover:text-neon-green hover:shadow-neon-green"
          >
            <Mail className="h-4 w-4" />
          </a>

        </div>

        {/* Copyright */}
        <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-500">
          © 2026 Tejas Deore. All rights reserved.
        </p>

      </div>
    </footer>
  );
}