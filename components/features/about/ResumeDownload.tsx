import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function ResumeDownload() {
  const email = siteConfig.links.email.replace('mailto:', '');

  return (
    <section className="border-t border-line pt-12 md:pt-14">
      <h2 className="h-section mb-4 font-display font-bold text-paper">CV</h2>
      <p className="max-w-[60ch] leading-relaxed text-fog">
        I don&apos;t post my CV publicly — write to me and I&apos;ll send it
        over. The fastest way is email:
      </p>
      <p className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3">
        <Link
          href={siteConfig.links.email}
          className="inline-flex min-h-12 items-center text-lg font-medium break-all text-paper underline decoration-lime decoration-2 underline-offset-8 transition-colors hover:text-lime"
        >
          {email}
        </Link>
        <Link
          href="/contact"
          className="group inline-flex min-h-12 items-center gap-1.5 font-medium text-lime"
        >
          Or use the contact page
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </p>
    </section>
  );
}
