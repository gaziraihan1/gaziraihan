import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { ProjectMarkdown } from './ProjectMarkdown';
import { ProjectGallery } from './ProjectGallery';
import { ProjectNavigation } from './ProjectNavigation';
import type { ProjectDetailProps, ProjectTag } from '@/types/project';

const statusLabels: Record<string, string> = {
  LIVE: 'Live',
  IN_PROGRESS: 'In progress',
  ARCHIVED: 'Archived',
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
  }).format(new Date(date));
}

/**
 * Case study layout — editorial, ruled, no cards.
 * Database project metrics are intentionally never rendered
 * (they are invented numbers). Screenshots use object-contain
 * so they are never cropped mid-text.
 */
export function ProjectDetail({ project, previousProject, nextProject }: ProjectDetailProps) {
  const status = statusLabels[project.status] ?? project.status;

  return (
    <article className="wrap section-pad min-w-0 overflow-x-clip">
      <Link
        href="/projects"
        className="inline-flex min-h-11 items-center gap-2 text-sm text-fog transition-colors hover:text-lime"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to projects
      </Link>

      <div className="mt-10 max-w-4xl">
        <h1 className="h-page mb-6 font-display font-bold text-balance text-paper">
          {project.title}
        </h1>
        <p className="max-w-[65ch] text-lg leading-relaxed text-fog md:text-xl">
          {project.summary}
        </p>
      </div>

      <dl className="mt-12 grid gap-x-10 gap-y-6 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <dt className="mb-1.5 font-mono text-xs tracking-widest text-fog uppercase">Status</dt>
          <dd className="flex items-center gap-2 text-paper">
            <span aria-hidden="true" className="h-2 w-2 bg-lime" />
            {status}
          </dd>
        </div>
        <div>
          <dt className="mb-1.5 font-mono text-xs tracking-widest text-fog uppercase">Timeline</dt>
          <dd className="text-paper">
            {project.startDate ? formatDate(project.startDate) : formatDate(project.createdAt)}
            {' — '}
            {project.isCurrent
              ? 'Present'
              : project.endDate
                ? formatDate(project.endDate)
                : '—'}
          </dd>
        </div>
        <div>
          <dt className="mb-1.5 font-mono text-xs tracking-widest text-fog uppercase">Role</dt>
          <dd className="text-paper">Full-Stack Developer</dd>
        </div>
        <div>
          <dt className="mb-1.5 font-mono text-xs tracking-widest text-fog uppercase">Published</dt>
          <dd className="text-paper">{formatDate(project.createdAt)}</dd>
        </div>
      </dl>

      <div className="relative mt-10 aspect-video overflow-hidden border border-line bg-[#0c0d0c]">
        <Image
          src={project.thumbnail}
          alt={`${project.title} screenshot`}
          fill
          priority
          className="object-contain"
          sizes="100vw"
        />
      </div>

      {(project.demoUrl || project.repoUrl) && (
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 bg-lime px-6 font-semibold text-ink transition-colors hover:bg-paper"
            >
              View live site
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-1.5 font-medium text-paper underline decoration-lime decoration-2 underline-offset-8 transition-colors hover:text-lime"
            >
              View source code
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      )}

      <div className="mt-16 grid min-w-0 gap-12 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-8">
          <ProjectMarkdown content={project.description} />
        </div>

        <aside className="min-w-0 lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <h2 className="mb-4 font-mono text-xs font-medium tracking-widest text-lime uppercase">
              Technologies
            </h2>
            {project.tags.length > 0 ? (
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-2">
                {project.tags.map((tag: ProjectTag, i: number) => (
                  <li
                    key={tag.id}
                    className="group min-w-0 overflow-hidden rounded-lg border border-line bg-panel transition-all duration-200 hover:-translate-y-0.5 hover:border-lime"
                  >
                    <span aria-hidden="true" className="block h-[3px] bg-lime" />
                    <div className="p-4 md:p-5">
                      <p className="font-display text-2xl leading-none font-bold text-fog/40 md:text-3xl">
                        {String(i + 1).padStart(2, '0')}
                      </p>
                      <p className="mt-2 font-display text-xl font-semibold break-words text-paper transition-colors duration-200 group-hover:text-lime md:text-2xl">
                        {tag.name}
                      </p>
                      <p className="mt-1.5 font-mono text-[11px] tracking-widest text-fog uppercase">
                        {String(i + 1).padStart(2, '0')} — Technology
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="border-t border-line pt-4 text-fog">—</p>
            )}
          </div>
        </aside>
      </div>

      {project.images && project.images.length > 0 && (
        <section className="mt-20">
          <h2 className="h-section mb-8 font-display font-bold text-paper">Gallery</h2>
          <ProjectGallery images={project.images} />
        </section>
      )}

      <div className="mt-20 border-t border-line pt-10">
        <ProjectNavigation previous={previousProject} next={nextProject} />
      </div>
    </article>
  );
}
