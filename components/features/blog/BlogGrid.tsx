import Image from 'next/image';
import Link from 'next/link';

interface BlogGridProps {
  posts: Array<{
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    publishedAt: Date | null;
    thumbnail?: string | null;
    tags: Array<{ id: string; name: string; slug: string; color: string }>;
    author?: { name: string | null } | null;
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

/** Writing index — ruled rows, not cards. */
export function BlogGrid({ posts }: BlogGridProps) {
  if (posts.length === 0) return null;

  return (
    <div className="border-b border-line">
      {posts.map((post) => (
        <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
          <article className="grid gap-4 border-t border-line py-8 md:grid-cols-[11rem_1fr_auto] md:items-start md:gap-10">
            <time className="font-mono text-sm text-fog">{formatDate(post.publishedAt)}</time>
            <div>
              <h2 className="text-xl font-bold text-paper transition-colors group-hover:text-lime md:text-2xl">
                {post.title}
              </h2>
              <p className="mt-2 max-w-[65ch] leading-relaxed text-fog">{post.excerpt}</p>
              {post.tags.length > 0 && (
                <p className="mt-3 text-sm text-fog">
                  {post.tags.map((tag) => tag.name).join(' · ')}
                </p>
              )}
            </div>
            {post.thumbnail && (
              <div className="relative hidden aspect-video w-44 overflow-hidden border border-line bg-[#0c0d0c] md:block">
                <Image
                  src={post.thumbnail}
                  alt=""
                  fill
                  loading="lazy"
                  className="object-contain"
                  sizes="11rem"
                />
              </div>
            )}
          </article>
        </Link>
      ))}
    </div>
  );
}
