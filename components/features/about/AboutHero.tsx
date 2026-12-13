import Image from 'next/image';
import { siteConfig } from '@/config/site';

export function AboutHero() {
  const email = siteConfig.links.email.replace('mailto:', '');

  const info = [
    { label: 'Location', value: 'Dhaka, Bangladesh' },
    { label: 'Email', value: email },
    { label: 'Availability', value: 'For new opportunities' },
    { label: 'Work Type', value: 'Remote / Hybrid' },
  ];

  return (
    <section className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-14">
      <figure>
        <div className="relative aspect-square overflow-hidden border border-line bg-panel">
          <Image
            src="/portfolio-image-for-gaziraihan.png?v=7816ab0"
            alt="Mohammad Raihan Gazi"
            fill
            className="object-cover"
            loading="eager"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <figcaption className="flex items-baseline justify-end gap-4 pt-4 text-sm">
          <span className="font-mono text-xs text-fog">Dhaka, Bangladesh</span>
        </figcaption>
      </figure>

      <div>
        <h1 className="h-page mb-3 font-display font-bold text-balance text-paper">
          Mohammad Raihan <span className="text-lime">Gazi</span>
        </h1>
        <p className="mb-6 font-mono text-sm tracking-widest text-lime uppercase">
          Full-Stack Developer
        </p>

        <p className="max-w-[60ch] leading-relaxed text-fog">
          I&apos;m a full-stack developer from Dhaka, Bangladesh. I enjoy the
          whole journey of building software — designing the interface, writing
          the backend, and making sure the two work together smoothly. Most of
          my work is in React, Next.js, and TypeScript.
        </p>

        <dl className="mt-8 border-b border-line">
          {info.map((item) => (
            <div
              key={item.label}
              className="group grid grid-cols-[7.5rem_1fr] items-baseline gap-4 border-t border-line py-2.5 transition-[padding] duration-200 hover:pl-1.5"
            >
              <dt className="font-mono text-xs tracking-widest text-lime uppercase">
                {item.label}
              </dt>
              <dd className="font-display font-medium break-all text-paper">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
