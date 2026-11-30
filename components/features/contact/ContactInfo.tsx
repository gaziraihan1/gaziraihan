import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function ContactInfo() {
  const email = siteConfig.links.email.replace('mailto:', '');

  const details = [
    { label: 'Email', value: email, href: siteConfig.links.email },
    { label: 'Location', value: 'Dhaka, Bangladesh', href: null },
    { label: 'Response Time', value: 'Usually within 24-48 hours', href: null },
  ];

  const socials = [
    { label: 'GitHub', href: siteConfig.links.github },
    { label: 'LinkedIn', href: siteConfig.links.linkedin },
    { label: 'X', href: siteConfig.links.twitter },
  ];

  return (
    <div>
      <dl className="border-b border-line">
        {details.map((detail) => (
          <div key={detail.label} className="border-t border-line py-5">
            <dt className="mb-1.5 font-mono text-xs tracking-widest text-fog uppercase">
              {detail.label}
            </dt>
            <dd>
              {detail.href ? (
                <Link
                  href={detail.href}
                  className="inline-flex min-h-11 items-center break-all text-paper underline decoration-lime decoration-2 underline-offset-8 transition-colors hover:text-lime"
                >
                  {detail.value}
                </Link>
              ) : (
                <span className="text-paper">{detail.value}</span>
              )}
            </dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-10 mb-2 text-base font-semibold text-paper">Connect With Me</h3>
      <ul>
        {socials.map((social) => (
          <li key={social.label} className="border-b border-line last:border-b-0">
            <Link
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-12 items-center justify-between text-paper transition-colors hover:text-lime"
            >
              {social.label}
              <ArrowUpRight className="h-4 w-4 text-fog transition-all group-hover:text-lime" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
