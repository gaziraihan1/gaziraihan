'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useMobile } from '@/hooks/useMobile';

type Accent = 'orange' | 'amber' | 'rose' | 'teal' | 'none';

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  accent?: Accent;
}

const accentStyles: Record<Accent, { glow: string; hover: string }> = {
  orange: {
    glow: 'bg-[radial-gradient(120%_120%_at_100%_0%,rgba(249,115,22,0.14),transparent_55%)]',
    hover: 'hover:border-orange-400/40',
  },
  amber: {
    glow: 'bg-[radial-gradient(120%_120%_at_100%_0%,rgba(252,211,77,0.12),transparent_55%)]',
    hover: 'hover:border-amber-400/40',
  },
  rose: {
    glow: 'bg-[radial-gradient(120%_120%_at_100%_0%,rgba(251,113,133,0.12),transparent_55%)]',
    hover: 'hover:border-rose-400/40',
  },
  teal: {
    glow: 'bg-[radial-gradient(120%_120%_at_100%_0%,rgba(45,212,191,0.12),transparent_55%)]',
    hover: 'hover:border-teal-400/40',
  },
  none: {
    glow: '',
    hover: 'hover:border-white/25',
  },
};

export function BentoCard({ children, className, accent = 'none' }: BentoCardProps) {
  const isMobile = useMobile();
  const styles = accentStyles[accent];

  // On mobile, disable expensive hover effects and transitions
  if (isMobile) {
    return (
      <div
        className={cn(
          'group relative overflow-hidden rounded-2xl border border-white/10',
          'bg-white/[0.04]',
          'shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]',
          className
        )}
      >
        <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0', styles.glow)} />
        <div className="relative z-10 h-full p-6">{children}</div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-white/10',
        'bg-white/[0.04] transition-all duration-300',
        'shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]',
        'hover:-translate-y-1 hover:bg-white/[0.06]',
        'hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_40px_-16px_rgba(0,0,0,0.6)]',
        styles.hover,
        className
      )}
    >
      <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0', styles.glow)} />
      <div className="relative z-10 h-full p-6">{children}</div>
    </div>
  );
}