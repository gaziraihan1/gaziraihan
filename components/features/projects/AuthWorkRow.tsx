import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface AuthWorkRowProps {
  /** Display index, e.g. "02" */
  index: string;
}

/**
 * Static work row for the @gablura/auth npm packages.
 * These packages are not in the projects database, so this row is
 * maintained in code and interleaved with the database projects.
 */
export function AuthWorkRow({ index }: AuthWorkRowProps) {
  return (
    <article className="grid gap-8 border-t border-line py-10 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-5">
        <p className="mb-4 font-mono text-sm text-lime">{index}</p>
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

      <div className="lg:col-span-7">
        <div className="flex h-full flex-col justify-center border border-line bg-panel p-6 md:p-8">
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
            ].map((feature, i) => (
              <li
                key={feature}
                className="group min-w-0 overflow-hidden rounded-lg border border-line bg-panel transition-all duration-200 hover:-translate-y-0.5 hover:border-lime"
              >
                <span aria-hidden="true" className="block h-[3px] bg-lime" />
                <div className="p-4 md:p-5">
                  <p className="font-display text-2xl leading-none font-bold text-fog/40 md:text-3xl">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <p className="mt-2 font-display text-xl font-semibold break-words text-paper transition-colors duration-200 group-hover:text-lime md:text-2xl">
                    {feature}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] tracking-widest text-fog uppercase">
                    {String(i + 1).padStart(2, '0')} — @gablura/auth
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
