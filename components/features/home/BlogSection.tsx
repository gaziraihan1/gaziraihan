'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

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
    <section className="py-24 container mx-auto px-4 md:px-10 xl:px-14">
      <div className="mb-12">
        <p className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-3">
          // writing
        </p>
        <div className="flex items-end justify-between">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Recent Posts
          </h2>
          <Link
            href="/blog"
            className="group flex items-center gap-1.5 text-sm text-amber-300/80 hover:text-amber-200 transition-colors"
          >
            View all
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {posts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
          >
            <Link href={`/blog/${post.slug}`} className="group block">
              <article className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-white/20 hover:bg-white/[0.05] transition-all duration-300">
                {/* Date */}
                <time className="text-xs text-gray-600 font-mono">
                  {formatDate(post.publishedAt)}
                </time>

                {/* Title */}
                <h3 className="text-lg font-semibold text-white mt-3 mb-2 group-hover:text-amber-300 transition-colors line-clamp-2">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-gray-500 line-clamp-2 mb-4">
                  {post.excerpt}
                </p>

                {/* Tags + Arrow */}
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex gap-1.5">
                    {post.tags.slice(0, 2).map((tag) => (
                      <Badge
                        key={tag.name}
                        variant="secondary"
                        className="text-[10px] px-1.5 py-0"
                      >
                        {tag.name}
                      </Badge>
                    ))}
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover:text-amber-300 transition-colors" />
                </div>
              </article>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
