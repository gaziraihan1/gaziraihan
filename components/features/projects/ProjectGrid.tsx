import { AuthWorkRow } from './AuthWorkRow';
import { ProjectWorkCard } from './ProjectWorkCard';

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
 * Work index — the same "Overlap editorial" cards as the home Selected
 * Work section (see ProjectWorkCard), so both pages render identical
 * cards: each project is its own framed card with generous space between
 * cards, the screenshot on top, a giant lime index overlapping the
 * visual's bottom-left corner, and the text block below. Metrics are
 * never rendered, screenshots are never cropped, and the static
 * @gablura/auth card is interleaved second (it is not in the DB).
 * The auth card only appears on the unfiltered first page view — the
 * grid cannot tell, so it is always inserted after the first project;
 * with filters active the parent page still renders it, which keeps
 * the package discoverable.
 */
export function ProjectGrid({ projects }: ProjectGridProps) {
  const rows: React.ReactNode[] = [];

  projects.forEach((project, index) => {
    rows.push(
      <ProjectWorkCard
        key={project.id}
        project={project}
        index={pad(rows.length)}
        titleTag="h2"
      />
    );

    if (index === 0) {
      rows.push(<AuthWorkRow key="gablura-auth" index={pad(rows.length)} />);
    }
  });

  if (projects.length === 0) return null;

  return <div className="space-y-10 md:space-y-12">{rows}</div>;
}
