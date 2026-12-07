/**
 * The Raihan Gazi brand lockup — one mark, two sizes.
 *
 * nav:    the Interlocked RG logo mark beside the name (RAIHAN in
 *         paper, GAZI in lime) and a mono role line underneath.
 * footer: the logo mark beside the name set big across the footer
 *         top in Playfair Display, with a mono detail row. No gradients,
 *         no glow — the mark and the type do the work.
 */
import { Logo } from './Logo';

export function Wordmark({ variant = 'nav' }: { variant?: 'nav' | 'footer' }) {
  if (variant === 'footer') {
    return (
      <div>
        <div className="flex items-center gap-4 sm:gap-6">
          <Logo className="h-12 w-12 shrink-0 text-paper sm:h-16 sm:w-16" />
          <p className="font-display text-[clamp(2.5rem,7.5vw,5rem)] leading-none font-bold tracking-tight uppercase">
            Raihan <span className="text-lime">Gazi</span>
          </p>
        </div>
        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 font-mono text-xs tracking-widest text-fog uppercase">
          <span>Full-Stack Developer</span>
          <span>
            Dhaka, Bangladesh <span className="text-lime">—</span> ©{' '}
            {new Date().getFullYear()}
          </span>
        </div>
      </div>
    );
  }

  return (
    <span className="flex items-center gap-3">
      <Logo className="h-9 w-9 shrink-0 text-paper" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-base font-bold tracking-tight text-paper uppercase">
          Raihan <span className="text-lime">Gazi</span>
        </span>
        <span className="mt-1 font-mono text-[10px] tracking-widest text-fog uppercase">
          Full-Stack Developer
        </span>
      </span>
    </span>
  );
}
