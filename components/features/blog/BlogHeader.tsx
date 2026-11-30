interface BlogHeaderProps {
  totalPosts: number;
}

export function BlogHeader({ totalPosts }: BlogHeaderProps) {
  return (
    <div className="mb-12">
      <h1 className="mb-5 text-4xl font-bold tracking-tight text-paper md:text-6xl">
        Writing
      </h1>
      <p className="max-w-[60ch] text-lg leading-relaxed text-fog">
        Notes on web development, React, and the occasional lesson I had to
        learn the hard way. Written for myself first, published for everyone.
      </p>
      <p className="mt-6 font-mono text-sm text-fog">{totalPosts} articles</p>
    </div>
  );
}
