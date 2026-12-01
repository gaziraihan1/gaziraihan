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
          <ul className="text-sm text-paper">
            {[
              'RS256 dual-token JWT',
              'Refresh token rotation',
              'Redis-backed sessions',
              'TOTP two-factor authentication',
            ].map((feature, i) => (
              <li key={feature} className="group flex items-baseline py-2">
                <span className="transition-all duration-200 group-hover:translate-x-1 group-hover:text-lime">
                  <sup className="mr-2 font-mono text-[11px] font-normal text-lime">
                    {String(i + 1).padStart(2, '0')}
                  </sup>
                  {feature}
                </span>
                <span
                  aria-hidden="true"
                  className="mx-3 min-w-8 flex-1 border-b-2 border-dotted border-line transition-colors duration-200 group-hover:border-lime"
                />
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-lime" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
