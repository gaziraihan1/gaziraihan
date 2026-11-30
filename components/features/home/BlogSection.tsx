import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface BlogSectionProps {
  posts: Array<{
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    publishedAt: Date | null;
    tags: Array<{ name: string; color: string }>;
  }>;
}

function formatDate(date: Date | null) {
  if (!date) return '';
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function BlogSection({ posts }: BlogSectionProps) {
  if (posts.length === 0) return null;

  return (
    <section className="border-t border-line bg-panel">
      <div className="wrap section-pad">
      <div className="mb-10 flex md:mb-12 flex-wrap items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-sm text-lime">04</span>
          <h2 className="h-section font-display font-bold text-paper">
            Writing
          </h2>
        </div>
        <Link
          href="/blog"
          className="group inline-flex min-h-11 items-center gap-1.5 text-sm text-fog transition-colors hover:text-lime"
        >
          All posts
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      <div className="border-b border-line">
        {posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
            <article className="grid gap-2 border-t border-line py-8 md:grid-cols-[11rem_1fr] md:gap-10">
              <time className="font-mono text-sm text-fog">{formatDate(post.publishedAt)}</time>
              <div>
                <h3 className="text-xl font-bold text-paper transition-colors group-hover:text-lime">
                  {post.title}
                </h3>
                <p className="mt-2 max-w-[65ch] leading-relaxed text-fog">{post.excerpt}</p>
                {post.tags.length > 0 && (
                  <p className="mt-3 text-sm text-fog">
                    {post.tags.map((tag) => tag.name).join(' · ')}
                  </p>
                )}
              </div>
            </article>
          </Link>
        ))}
      </div>
    </div>
    </section>
  );
}
