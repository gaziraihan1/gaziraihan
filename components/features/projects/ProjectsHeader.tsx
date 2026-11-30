interface ProjectsHeaderProps {
  totalProjects: number;
}

export function ProjectsHeader({ totalProjects }: ProjectsHeaderProps) {
  return (
    <div className="mb-12">
      <h1 className="mb-5 text-4xl font-bold tracking-tight text-paper md:text-6xl">
        Work
      </h1>
      <p className="max-w-[60ch] text-lg leading-relaxed text-fog">
        A selection of things I&apos;ve built — client work, side projects, and
        experiments. Each one taught me something worth keeping.
      </p>
      <p className="mt-6 font-mono text-sm text-fog">
        {totalProjects} projects · Full-stack — frontend — packages
      </p>
    </div>
  );
}
