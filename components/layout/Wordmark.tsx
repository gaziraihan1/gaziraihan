/**
 * The Raihan Gazi brand lockup — one mark, two sizes.
 *
 * nav:    a solid lime tile with "RG" set in charcoal Bricolage,
 *         beside the name (RAIHAN in paper, GAZI in lime) and a
 *         mono role line underneath.
 * footer: the name set big across the footer top in Bricolage,
 *         with a mono detail row. No gradients, no glow — the tile
 *         and the type do the work.
 */
export function Wordmark({ variant = 'nav' }: { variant?: 'nav' | 'footer' }) {
  if (variant === 'footer') {
    return (
      <div>
        <p className="font-display text-[clamp(2.5rem,7.5vw,5rem)] leading-none font-extrabold tracking-tight uppercase">
          Raihan <span className="text-lime">Gazi</span>
        </p>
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
      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center bg-lime font-display text-sm font-extrabold tracking-tight text-ink"
      >
        RG
      </span>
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
