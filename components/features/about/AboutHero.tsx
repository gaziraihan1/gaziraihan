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
            src="/portfolio-image-for-gaziraihan.png"
            alt="Mohammad Raihan Gazi"
            fill
            className="object-cover"
            loading="eager"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <figcaption className="flex items-baseline justify-between gap-4 pt-4 text-sm">
          <span className="text-paper">Mohammad Raihan Gazi</span>
          <span className="font-mono text-xs text-fog">Dhaka, Bangladesh</span>
        </figcaption>
      </figure>

      <div>
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-balance text-paper md:text-5xl">
          Hi, I&apos;m Mohammad Raihan Gazi
        </h1>
        <p className="mb-6 text-xl text-lime">Full-Stack Developer</p>

        <p className="max-w-[60ch] leading-relaxed text-fog">
          I&apos;m a full-stack developer from Dhaka, Bangladesh. I enjoy the
          whole journey of building software — designing the interface, writing
          the backend, and making sure the two work together smoothly. Most of
          my work is in React, Next.js, and TypeScript.
        </p>

        <dl className="mt-10 border-b border-line">
          {info.map((item) => (
            <div
              key={item.label}
              className="grid grid-cols-[8rem_1fr] gap-4 border-t border-line py-4"
            >
              <dt className="font-mono text-xs tracking-widest text-fog uppercase">
                {item.label}
              </dt>
              <dd className="break-all text-paper">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
