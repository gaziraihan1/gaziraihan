import Link from 'next/link';

interface RelatedPostsProps {
  posts: Array<{
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    thumbnail?: string | null;
    publishedAt?: Date | null;
    tags: Array<{ id: string; name: string; slug: string }>;
  }>;
}

function formatDate(date: Date | null | undefined) {
  if (!date) return '';
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold text-paper">Related posts</h2>
      <div className="border-b border-line">
        {posts.map((post) => (
          <Link key={post.id} href={`/blog/${post.slug}`} className="group block">
            <article className="grid gap-2 border-t border-line py-6 md:grid-cols-[11rem_1fr] md:gap-10">
              <time className="font-mono text-sm text-fog">{formatDate(post.publishedAt)}</time>
              <div>
                <h3 className="text-lg font-bold text-paper transition-colors group-hover:text-lime">
                  {post.title}
                </h3>
                <p className="mt-1 max-w-[65ch] leading-relaxed text-fog">{post.excerpt}</p>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}
