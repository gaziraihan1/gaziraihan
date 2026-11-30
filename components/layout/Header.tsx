'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

const socials = [
  { label: 'GitHub', href: siteConfig.links.github },
  { label: 'LinkedIn', href: siteConfig.links.linkedin },
  { label: 'X', href: siteConfig.links.twitter },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/95 backdrop-blur">
      <div className="wrap">
        <div className="flex min-h-16 items-center justify-between gap-4 py-2">
          <Link
            href="/"
            className="flex min-h-11 items-center gap-2.5 text-lg font-bold tracking-tight text-paper"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 bg-lime" />
            <span>
              Raihan <span className="text-lime">Gazi</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex min-h-11 items-center text-sm text-fog transition-colors hover:text-paper"
              >
                {item.title}
              </Link>
            ))}
            <Link
              href="/uses"
              className="flex min-h-11 items-center text-sm text-fog transition-colors hover:text-paper"
            >
              Uses
            </Link>
          </nav>

          <div className="hidden items-center gap-6 md:flex">
            {socials.map((social) => (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-1 text-sm text-fog transition-colors hover:text-lime"
              >
                {social.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ))}
            <Link
              href="/contact"
              className="flex min-h-11 items-center bg-lime px-4 text-sm font-semibold text-ink transition-colors hover:bg-paper"
            >
              Let&apos;s Talk
            </Link>
          </div>

          <button
            type="button"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            className="flex h-11 w-11 items-center justify-center text-paper md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t border-line md:hidden">
          <div className="wrap py-4">
            <nav aria-label="Mobile" className="flex flex-col">
              {siteConfig.navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex min-h-12 items-center border-b border-line text-lg font-medium text-paper last:border-b-0"
                >
                  {item.title}
                </Link>
              ))}
              <Link
                href="/uses"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex min-h-12 items-center text-lg font-medium text-paper"
              >
                Uses
              </Link>
            </nav>

            <div className="flex flex-wrap gap-x-6 gap-y-2 py-4">
              {socials.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-1 text-sm text-fog"
                >
                  {social.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>

            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex min-h-12 items-center justify-center bg-lime text-base font-semibold text-ink"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
