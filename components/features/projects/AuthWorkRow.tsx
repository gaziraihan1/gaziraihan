import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { iconForName } from '@/lib/list-icons';

interface AuthWorkRowProps {
  /** Display index, e.g. "02" */
  index: string;
}

/**
 * Static work card for the @gablura/auth npm packages — same "Overlap
 * editorial" card treatment as the other Selected Work cards, so the
 * section reads as one set of distinct cards: the npm-install panel
 * (with the stacked-centred feature list) on top, a giant lime index
 * overlapping its bottom-left corner, and the text block below.
 * These packages are not in the projects database, so this card is
 * maintained in code and interleaved with the database projects.
 */
export function AuthWorkRow({ index }: AuthWorkRowProps) {
  return (
    <article className="relative overflow-hidden rounded-xl border border-line bg-panel">
      <div className="relative">
        <div className="flex flex-col justify-center border-b border-line bg-panel p-6 md:p-8">
          <p className="mb-6 font-mono text-sm text-fog">
            <span className="text-lime">$</span> npm install @gablura/auth-core
            @gablura/auth-next
          </p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-2">
            {[
              'RS256 dual-token JWT',
              'Refresh token rotation',
              'Redis-backed sessions',
              'TOTP two-factor authentication',
            ].map((feature) => {
              const Icon = iconForName(feature);
              return (
                <li
                  key={feature}
                  className="group flex min-w-0 flex-col items-center gap-3 rounded-lg border border-line bg-panel p-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-lime md:p-5"
                >
                  <Icon
                    aria-hidden="true"
                    className="h-8 w-8 shrink-0 text-lime"
                  />
                  <p className="min-w-0 font-display text-base font-semibold break-words text-paper transition-colors duration-200 group-hover:text-lime md:text-lg">
                    {feature}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-5 left-5 font-display text-5xl font-bold text-lime md:-bottom-7 md:left-8 md:text-7xl"
        >
          {index}
        </span>
      </div>

      <div className="p-6 pt-10 md:p-8 md:pt-12">
        <h3 className="mb-3 text-2xl font-bold tracking-tight text-paper">
          @gablura/auth
        </h3>
        <p className="mb-5 max-w-[60ch] leading-relaxed text-fog">
          Authentication packages published on npm: @gablura/auth-core and
          @gablura/auth-next. RS256 dual-token JWT, refresh rotation, Redis
          sessions, and TOTP two-factor authentication.
        </p>
        <p className="mb-6 text-sm text-fog">
          TypeScript · JWT · Redis · npm — v1.2.4
        </p>
        <Link
          href="https://www.npmjs.com/package/@gablura/auth-core"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-11 items-center gap-1.5 font-medium text-lime"
        >
          View on npm
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
