import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import type { Accent } from './Accent';
import { accentHex } from './Accent';

interface NeonButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'solid' | 'outline' | 'ghost';
  accent?: Accent;
  icon?: 'arrow' | 'download' | 'none';
  external?: boolean;
  className?: string;
}

export function NeonButton({
  children,
  href,
  onClick,
  variant = 'solid',
  accent = 'cyan',
  icon = 'arrow',
  external = false,
  className = '',
}: NeonButtonProps) {
  const color = accentHex[accent];

  const base =
    'group relative isolate inline-flex items-center justify-center gap-2 px-6 py-3 font-display text-sm font-semibold tracking-widest uppercase transition-all duration-300 hud-corners';

  const variants: Record<string, string> = {
    solid: 'text-base-900',
    outline: 'bg-transparent text-slate-100',
    ghost: 'bg-transparent text-slate-300 hover:text-white',
  };

  const Icon =
    icon === 'download'
      ? Download
      : icon === 'arrow'
        ? ArrowRight
        : null;

  const content = (
    <>
      {/* Solid background */}
      {variant === 'solid' && (
        <span
          className="absolute inset-0 z-0 rounded-[inherit] opacity-90 transition-all duration-300 group-hover:opacity-100"
          style={{
            background: `linear-gradient(135deg, ${color}, ${color}aa)`,
            boxShadow: `0 0 20px ${color}66, 0 0 40px ${color}33`,
          }}
        />
      )}

      {/* Outline background */}
      {variant === 'outline' && (
        <span
          className="absolute inset-0 z-0 rounded-[inherit] border bg-white/0 transition-all duration-300 group-hover:bg-white/[0.03]"
          style={{
            borderColor: `${color}80`,
            boxShadow: `inset 0 0 12px ${color}22`,
          }}
        />
      )}

      {/* Button content */}
      <span className="relative z-10 flex items-center gap-2">
        {children}

        {Icon && (
          <Icon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        )}
      </span>
    </>
  );

  const motionProps = {
    whileHover: { scale: 1.04 },
    whileTap: { scale: 0.97 },
  };

  const isDownload = icon === 'download';

  const handleDownload = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isDownload) {
      e.preventDefault();

      const link = document.createElement('a');
      link.href = href || '/resume.pdf';
      link.download = 'Tejas_Deore_Resume.pdf';

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={handleDownload}
        {...(external
          ? {
              target: '_blank',
              rel: 'noopener noreferrer',
            }
          : {})}
        className={`${base} ${variants[variant]} ${className}`}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}