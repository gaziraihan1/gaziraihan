import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { AuthWorkRow } from '@/components/features/projects/AuthWorkRow';
import { ProjectWorkCard } from '@/components/features/projects/ProjectWorkCard';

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
 * Selected Work — "Overlap editorial" cards, shared with the /projects
 * index (see ProjectWorkCard) so both pages render identical cards.
 * Each project is its own framed card with generous space between cards,
 * so the cards read as separate cards at a glance. Project metrics from
 * the database are intentionally never rendered (they are invented
 * numbers), and screenshots use object-contain so nothing is ever
 * cropped mid-text.
 */
export function FeaturedWork({ projects }: FeaturedWorkProps) {
  // The @gablura/auth card sits second, after the first database project.
  const rows: React.ReactNode[] = [];

  projects.forEach((project, index) => {
    rows.push(
      <ProjectWorkCard
        key={project.id}
        project={project}
        index={pad(rows.length)}
      />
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

      <div className="space-y-10 md:space-y-12">{rows}</div>
    </div>
    </section>
  );
}
