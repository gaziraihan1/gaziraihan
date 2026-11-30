'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { ProjectTag } from '@/types/project';

interface ProjectFiltersProps {
  tags: ProjectTag[];
  categories: string[];
  currentTag?: string;
  currentCategory?: string;
  currentSearch?: string;
}

const selectClass =
  'min-h-11 w-full border border-line bg-ink px-3 text-sm text-paper focus:outline-none focus:ring-2 focus:ring-lime sm:w-auto';

export function ProjectFilters({
  tags,
  categories,
  currentTag,
  currentCategory,
  currentSearch,
}: ProjectFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [search, setSearch] = useState(currentSearch || '');

  const hasActiveFilters = Boolean(currentSearch || currentTag || currentCategory);

  function updateParams(updates: Record<string, string | undefined>) {
    // Read the live query string in the handler (client-only) instead of
    // useSearchParams, which would force a Suspense boundary on the page.
    const params = new URLSearchParams(
      typeof window !== 'undefined' ? window.location.search : ''
    );
    for (const [key, value] of Object.entries(updates)) {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    }
    params.delete('page');
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  }

  // Debounced search, same behaviour as before: typing filters the list.
  useEffect(() => {
    if ((currentSearch || '') === search) return;
    const timer = setTimeout(() => {
      updateParams({ search: search || undefined });
    }, 400);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  return (
    <div className="mb-12 flex flex-col gap-3 border-y border-line py-5 sm:flex-row sm:flex-wrap sm:items-center">
      <label className="relative block w-full sm:w-72">
        <span className="sr-only">Search projects</span>
        <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-fog" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search projects…"
          className="min-h-11 w-full border border-line bg-ink pr-3 pl-10 text-sm text-paper placeholder:text-fog focus:outline-none focus:ring-2 focus:ring-lime"
        />
      </label>

      <label className="block">
        <span className="sr-only">Filter by technology</span>
        <select
          value={currentTag || ''}
          onChange={(e) => updateParams({ tag: e.target.value || undefined })}
          className={selectClass}
        >
          <option value="">All technologies</option>
          {tags.map((tag) => (
            <option key={tag.id} value={tag.slug}>
              {tag.name}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="sr-only">Filter by category</span>
        <select
          value={currentCategory || ''}
          onChange={(e) => updateParams({ category: e.target.value || undefined })}
          className={selectClass}
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={() => {
            setSearch('');
            router.push(pathname);
          }}
          className="min-h-11 text-left text-sm font-medium text-lime underline underline-offset-8 sm:text-center"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
