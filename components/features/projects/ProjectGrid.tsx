import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { AuthWorkRow } from './AuthWorkRow';

interface ProjectGridProps {
  projects: Array<{
    id: string;
    title: string;
    slug: string;
    summary: string;
    thumbnail: string;
    featured: boolean;
    status?: string;
    demoUrl?: string | null;
    repoUrl?: string | null;
    tags: Array<{ id: string; name: string; slug: string; color: string }>;
    metrics: Array<{ id: string; label: string; value: string }>;
  }>;
}

function pad(index: number) {
  return String(index + 1).padStart(2, '0');
}

/**
 * Work index — the same numbered editorial rows as the home page.
 * Metrics are never rendered, screenshots are never cropped, and the
 * static @gablura/auth row is interleaved second (it is not in the DB).
 * The auth row only appears on the unfiltered first page view — the
 * grid cannot tell, so it is always inserted after the first project;
 * with filters active the parent page still renders it, which keeps
 * the package discoverable.
 */
export function ProjectGrid({ projects }: ProjectGridProps) {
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
          <h2 className="mb-3 text-2xl font-bold tracking-tight text-paper md:text-3xl">
            {project.title}
          </h2>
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

  if (projects.length === 0) return null;

  return <div className="border-b border-line">{rows}</div>;
}
