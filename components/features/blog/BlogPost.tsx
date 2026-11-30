import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { BlogMarkdown } from './BlogMarkdown';

interface BlogPostProps {
  post: {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    thumbnail?: string | null;
    publishedAt?: Date | null;
    updatedAt?: Date | null;
    views?: number;
    tags: Array<{ id: string; name: string; slug: string; color?: string | null }>;
    author?: { id: string; name: string | null; email: string | null } | null;
  };
}

function formatDate(date: Date | null | undefined) {
  if (!date) return '';
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function BlogPost({ post }: BlogPostProps) {
  return (
    <div>
      <Link
        href="/blog"
        className="inline-flex min-h-11 items-center gap-2 text-sm text-fog transition-colors hover:text-lime"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to writing
      </Link>

      <h1 className="mt-8 mb-6 text-4xl font-bold tracking-tight text-balance text-paper md:text-5xl">
        {post.title}
      </h1>

      <div className="mb-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-line py-4 text-sm text-fog">
        <time className="font-mono">{formatDate(post.publishedAt)}</time>
        {post.author?.name && <span>By {post.author.name}</span>}
        {post.tags.length > 0 && (
          <span>{post.tags.map((tag) => tag.name).join(' · ')}</span>
        )}
      </div>

      {post.thumbnail && (
        <div className="relative mb-12 aspect-video overflow-hidden border border-line bg-[#0c0d0c]">
          <Image
            src={post.thumbnail}
            alt=""
            fill
            priority
            className="object-contain"
            sizes="100vw"
          />
        </div>
      )}

      <div className="max-w-[65ch]">
        <BlogMarkdown content={post.content} />
      </div>
    </div>
  );
}
