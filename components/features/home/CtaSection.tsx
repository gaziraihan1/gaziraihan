import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function CtaSection() {
  const email = siteConfig.links.email.replace('mailto:', '');

  return (
    <section className="border-t border-line">
      <div className="wrap section-pad">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-sm text-lime">05</span>
        <h2 className="h-section max-w-3xl font-display font-bold text-balance text-paper">
          Have a role or a project? Write to me.
        </h2>
      </div>

      <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-fog">
        I&apos;m open to freelance work and full-time roles. Tell me what
        you&apos;re working on — I usually reply within a day or two.
      </p>

      <p className="mt-8">
        <Link
          href={siteConfig.links.email}
          className="inline-flex min-h-12 items-center text-xl font-medium break-all text-paper underline decoration-lime decoration-2 underline-offset-8 transition-colors hover:text-lime md:text-2xl"
        >
          {email}
        </Link>
      </p>

      <div className="mt-8">
        <Link
          href="/contact"
          className="group inline-flex min-h-12 items-center gap-2 bg-lime px-6 font-semibold text-ink transition-colors hover:bg-paper"
        >
          Start a conversation
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
    </section>
  );
}
