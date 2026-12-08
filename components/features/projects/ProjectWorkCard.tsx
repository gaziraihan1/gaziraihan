import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ProjectVisual } from './ProjectVisual';

interface ProjectWorkCardProps {
  project: {
    title: string;
    slug: string;
    summary: string;
    thumbnail: string;
    tags: Array<{ name: string }>;
    demoUrl?: string | null;
    repoUrl?: string | null;
  };
  /** Display index, e.g. "01" */
  index: string;
  /** Heading level for the title — h3 in the home Selected Work
   *  section (under its h2), h2 on the /projects index. */
  titleTag?: 'h2' | 'h3';
}

/**
 * "Overlap editorial" project card, shared by the home Selected Work
 * section and the /projects index so both pages render identical cards:
 * each project is its own framed card with generous space between cards,
 * the screenshot on top, a giant lime index overlapping the visual's
 * bottom-left corner, and the text block below. The screenshot visual
 * hugs the image's true height (see ProjectVisual), so the number
 * straddles the actual image edge identically on every card.
 * Screenshots use object-contain so nothing is ever cropped mid-text,
 * and project metrics are never rendered (they are invented numbers).
 */
export function ProjectWorkCard({
  project,
  index,
  titleTag = 'h3',
}: ProjectWorkCardProps) {
  const stack = project.tags.map((tag) => tag.name).join(' · ');
  const TitleTag = titleTag;

  return (
    <article className="relative overflow-hidden rounded-xl border border-line bg-panel">
      <div className="relative">
        <ProjectVisual
          href={`/projects/${project.slug}`}
          src={project.thumbnail}
          alt={`${project.title} screenshot`}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-5 left-5 font-display text-5xl font-bold text-lime md:-bottom-7 md:left-8 md:text-7xl"
        >
          {index}
        </span>
      </div>

      <div className="p-6 pt-10 md:p-8 md:pt-12">
        <TitleTag className="mb-3 text-2xl font-bold tracking-tight text-paper">
          {project.title}
        </TitleTag>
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
    </article>
  );
}
