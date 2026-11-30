import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { Wordmark } from './Wordmark';

const connectLinks = [
  { label: 'GitHub', href: siteConfig.links.github, external: true },
  { label: 'LinkedIn', href: siteConfig.links.linkedin, external: true },
  { label: 'X', href: siteConfig.links.twitter, external: true },
  { label: 'Email', href: siteConfig.links.email, external: false },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-ink">
      <div className="wrap py-14">
        <div className="mb-12 border-b border-line pb-10">
          <Wordmark variant="footer" />
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="max-w-md leading-relaxed text-fog">{siteConfig.description}</p>
          </div>

          <nav aria-label="Footer">
            <h3 className="mb-4 text-sm font-semibold text-paper">Navigation</h3>
            <ul>
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-11 items-center text-sm text-fog transition-colors hover:text-lime"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/uses"
                  className="flex min-h-11 items-center text-sm text-fog transition-colors hover:text-lime"
                >
                  Uses
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h3 className="mb-4 text-sm font-semibold text-paper">Connect</h3>
            <ul>
              {connectLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    {...(link.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="flex min-h-11 items-center gap-1.5 text-sm text-fog transition-colors hover:text-lime"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-line pt-8 md:flex-row md:items-center">
          <p className="text-sm text-fog">
            © {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-sm text-fog">Made in Dhaka, with a lot of chai.</p>
        </div>
      </div>
    </footer>
  );
}
