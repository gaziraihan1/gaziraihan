import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { AuthWorkRow } from '@/components/features/projects/AuthWorkRow';

interface FeaturedWorkProps {
  projects: Array<{
    id: string;
    title: string;
    slug: string;
    summary: string;
    thumbnail: string;
    tags: Array<{ name: string; color: string }>;
    metrics: Array<{ label: string; value: string }>;
    demoUrl?: string | null;
    repoUrl?: string | null;
  }>;
}

function pad(index: number) {
  return String(index + 1).padStart(2, '0');
}

/**
 * Selected Work — numbered editorial rows.
 * Project metrics from the database are intentionally never rendered
 * (they are invented numbers), and screenshots use object-contain so
 * nothing is ever cropped mid-text.
 */
export function FeaturedWork({ projects }: FeaturedWorkProps) {
  // The @gablura/auth row sits second, after the first database project.
  const rows: React.ReactNode[] = [];

  projects.forEach((project, index) => {
    const stack = project.tags.map((tag) => tag.name).join(' · ');
    rows.push(
      <article
        key={project.id}
        className="grid gap-8 border-t border-line py-10 lg:grid-cols-12 lg:gap-10"
      >
        <div className="lg:col-span-5">
          <p className="mb-4 font-mono text-sm text-lime">{pad(rows.length)}</p>
          <h3 className="mb-3 text-2xl font-bold tracking-tight text-paper">
            {project.title}
          </h3>
          <p className="mb-5 max-w-[60ch] leading-relaxed text-fog">{project.summary}</p>
          {stack && <p className="mb-6 text-sm text-fog">{stack}</p>}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href={`/projects/${project.slug}`}
              className="group inline-flex min-h-11 items-center gap-1.5 font-medium text-lime"
            >
              View case study
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            {project.demoUrl && (
              <Link
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm text-fog underline decoration-line underline-offset-8 transition-colors hover:text-paper"
              >
                Live site
              </Link>
            )}
            {project.repoUrl && (
              <Link
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm text-fog underline decoration-line underline-offset-8 transition-colors hover:text-paper"
              >
                Source
              </Link>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <Link href={`/projects/${project.slug}`} className="block">
            <div className="relative aspect-video overflow-hidden border border-line bg-[#0c0d0c]">
              <Image
                src={project.thumbnail}
                alt={`${project.title} screenshot`}
                fill
                loading="lazy"
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
          </Link>
        </div>
      </article>
    );

    if (index === 0) {
      rows.push(<AuthWorkRow key="gablura-auth" index={pad(rows.length)} />);
    }
  });

  if (projects.length === 0) {
    rows.push(<AuthWorkRow key="gablura-auth" index="01" />);
  }

  return (
    <section className="border-t border-line">
      <div className="wrap section-pad">
      <div className="mb-10 flex md:mb-12 flex-wrap items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-sm text-lime">01</span>
          <h2 className="h-section font-display font-bold text-paper">
            Selected Work
          </h2>
        </div>
        <Link
          href="/projects"
          className="group inline-flex min-h-11 items-center gap-1.5 text-sm text-fog transition-colors hover:text-lime"
        >
          All work
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      <div className="border-b border-line">{rows}</div>
    </div>
    </section>
  );
}
