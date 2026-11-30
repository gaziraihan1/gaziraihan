import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

const facts = [
  { value: '59', label: 'GitHub repositories' },
  { value: '1,089', label: 'contributions in the last year' },
  { value: '2', label: 'npm packages published' },
  { value: '2023', label: 'learning web development since' },
];

export function HeroSection() {
  return (
    <section className="wrap section-pad pb-0">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="mb-6 font-mono text-xs tracking-widest text-fog uppercase">
            Full-Stack Developer — Dhaka, Bangladesh
          </p>

          <h1 className="mb-8 font-display text-[clamp(3.75rem,11vw,8rem)] leading-[0.92] font-bold tracking-tight text-balance uppercase">
            Raihan
            <br />
            <span className="text-lime">Gazi</span>
          </h1>

          <p className="mb-8 max-w-[60ch] text-lg leading-relaxed text-fog md:text-xl">
            I build and ship complete web products — interface, API, database
            and auth — mostly with Next.js, TypeScript and PostgreSQL.
          </p>

          <p className="mb-10 flex items-center gap-2.5 text-sm text-paper">
            <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-lime" />
            Available for roles — Dhaka / Remote
          </p>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href="/projects"
              className="group inline-flex min-h-12 items-center gap-2 bg-lime px-6 font-semibold text-ink transition-colors hover:bg-paper"
            >
              See the work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={siteConfig.links.email}
              className="inline-flex min-h-12 items-center font-medium text-paper underline decoration-lime decoration-2 underline-offset-8 transition-colors hover:text-lime"
            >
              Get in touch
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <figure className="mx-auto max-w-sm lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden border border-line bg-panel">
              <Image
                src="/portfolio-image-for-gaziraihan.png"
                alt="Portrait of Mohammad Raihan Gazi"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 24rem, 40vw"
              />
            </div>
            <figcaption className="flex items-baseline justify-between gap-4 pt-4 text-sm">
              <span className="text-paper">Mohammad Raihan Gazi</span>
              <span className="font-mono text-xs text-fog">Dhaka, Bangladesh</span>
            </figcaption>
          </figure>
        </div>
      </div>

      <dl className="mt-16 grid grid-cols-2 border-t border-line lg:grid-cols-4">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="flex flex-col border-b border-line px-1 py-6 lg:border-b-0 lg:border-l lg:py-8 lg:pl-6 lg:first:border-l-0 lg:first:pl-1"
          >
            <dd className="order-1 font-display text-3xl font-bold text-paper md:text-4xl">
              {fact.value}
            </dd>
            <dt className="order-2 mt-1 text-sm text-fog">{fact.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
