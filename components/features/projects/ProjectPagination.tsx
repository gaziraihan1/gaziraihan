import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ProjectPagination as ProjectPaginationData } from '@/types/project';

interface ProjectPaginationProps {
  pagination: ProjectPaginationData;
  currentParams: Record<string, string | undefined>;
}

function pageHref(currentParams: Record<string, string | undefined>, page: number) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(currentParams)) {
    if (value && key !== 'page') params.set(key, value);
  }
  if (page > 1) params.set('page', String(page));
  const query = params.toString();
  return query ? `/projects?${query}` : '/projects';
}

export function ProjectPagination({ pagination, currentParams }: ProjectPaginationProps) {
  const { currentPage, totalPages, hasNextPage, hasPrevPage } = pagination;

  return (
    <nav aria-label="Projects pagination" className="mt-12 flex items-center justify-between border-t border-line pt-8">
      {hasPrevPage ? (
        <Link
          href={pageHref(currentParams, currentPage - 1)}
          className="inline-flex min-h-11 items-center gap-2 font-medium text-lime"
        >
          <ArrowLeft className="h-4 w-4" />
          Previous
        </Link>
      ) : (
        <span />
      )}

      <p className="font-mono text-sm text-fog">
        Page {currentPage} of {totalPages}
      </p>

      {hasNextPage ? (
        <Link
          href={pageHref(currentParams, currentPage + 1)}
          className="inline-flex min-h-11 items-center gap-2 font-medium text-lime"
        >
          Next
          <ArrowRight className="h-4 w-4" />
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
