import { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type Accent = 'orange' | 'amber' | 'rose' | 'teal';

interface CardSectionHeaderProps {
  icon: ReactNode;
  title: string;
  accent?: Accent;
  action?: { label: string; href: string };
  right?: ReactNode;
}

const accentChips: Record<Accent, string> = {
  orange: 'bg-orange-400/10 border-orange-400/20 text-orange-400',
  amber: 'bg-amber-400/10 border-amber-400/20 text-amber-400',
  rose: 'bg-rose-400/10 border-rose-400/20 text-rose-400',
  teal: 'bg-teal-400/10 border-teal-400/20 text-teal-400',
};

export function CardSectionHeader({ icon, title, accent = 'amber', action, right }: CardSectionHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-3 mb-5">
      <div className="flex items-center gap-2.5 min-w-0">
        <span className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border', accentChips[accent])}>
          {icon}
        </span>
        <h3 className="text-base font-semibold text-white truncate">{title}</h3>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        {action && (
          <Link
            href={action.href}
            className="group/action flex items-center gap-1 text-xs font-medium text-amber-300/90 hover:text-amber-200 transition-colors"
          >
            {action.label}
            <ArrowRight className="w-3 h-3 transition-transform group-hover/action:translate-x-0.5" />
          </Link>
        )}
        {right}
      </div>
    </div>
  );
}