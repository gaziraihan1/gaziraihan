/**
 * Brand loader — restyled to the charcoal + lime system.
 * A solid lime "RG" tile (the wordmark mark) inside a lime ring,
 * the name set in Bricolage, and a solid lime progress bar.
 * No gradients, no other colors. Show/hide timing lives in
 * PageTransitionLoader and the .loader-* classes in globals.css,
 * which are unchanged.
 */
export function BrandLoader() {
  return (
    <div className="flex flex-col items-center gap-7">
      <div className="relative flex h-20 w-20 items-center justify-center">
        <span className="loader-ring absolute inset-0 rounded-full" aria-hidden="true" />
        <div className="loader-float flex h-12 w-12 items-center justify-center bg-lime font-display text-lg font-extrabold tracking-tight text-ink">
          RG
        </div>
      </div>

      <div className="text-center">
        <p className="font-display text-2xl font-bold tracking-tight text-paper">
          Raihan <span className="text-lime">Gazi</span>
        </p>
        <p className="mt-1.5 font-mono text-[11px] tracking-widest text-fog uppercase">
          Full-Stack Developer
        </p>
      </div>

      <div className="relative h-1 w-44 overflow-hidden rounded-full bg-white/10">
        <div className="loader-bar-fill absolute inset-y-0 w-2/5 rounded-full bg-lime" />
      </div>
    </div>
  );
}
