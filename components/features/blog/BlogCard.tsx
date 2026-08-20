"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

interface BlogCardProps {
  post: {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    publishedAt: Date | null;
    thumbnail?: string | null;
    tags: Array<{ id: string; name: string; slug: string; color: string }>;
    author?: { name: string | null } | null;
  };
  index: number;
  featured?: boolean;
}

function formatDate(date: Date | null) {
  if (!date) return "";

  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

function getReadingTime(excerpt: string) {
  return Math.ceil(excerpt.split(" ").length / 200) + 3;
}

function TagRow({ tags }: { tags: BlogCardProps["post"]["tags"] }) {
  if (tags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5 mb-3">
      {tags.slice(0, 3).map((tag) => {
        const safeColor = tag.color || "#ffffff";
        return (
          <Badge
            key={tag.id}
            variant="outline"
            className="text-[10px] px-2 py-0.5"
            style={{
              borderColor: `${safeColor}40`,
              color: safeColor,
            }}
          >
            {tag.name}
          </Badge>
        );
      })}
    </div>
  );
}

function MetaRow({ post, className }: { post: BlogCardProps["post"]; className?: string }) {
  return (
    <div className={`flex items-center gap-4 text-xs text-gray-400 ${className ?? ""}`}>
      <span className="inline-flex items-center gap-1.5">
        <Calendar className="w-3.5 h-3.5 text-amber-400/70" />
        {formatDate(post.publishedAt)}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Clock className="w-3.5 h-3.5 text-amber-400/70" />
        {getReadingTime(post.excerpt)} min read
      </span>
    </div>
  );
}

export function BlogCard({ post, index, featured = false }: BlogCardProps) {
  const cardGlass =
    "rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-[2px] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-300 hover:border-amber-400/30 hover:bg-white/[0.06]";

  if (featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        whileHover={{ y: -4 }}
        className="group md:col-span-2 lg:col-span-2"
      >
        <Card className={`overflow-hidden flex flex-col md:flex-row h-full ${cardGlass}`}>
          {post.thumbnail && (
            <div className="relative h-56 md:h-auto md:w-[42%] shrink-0 overflow-hidden">
              <Image
                src={post.thumbnail}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent md:bg-linear-to-r md:from-black/50" />
            </div>
          )}

          <div className="flex flex-col flex-1 p-6 md:p-8 justify-center">
            <TagRow tags={post.tags} />
            <h2 className="text-2xl md:text-3xl font-bold text-white group-hover:text-amber-300 transition-colors mb-3 line-clamp-2 tracking-tight">
              {post.title}
            </h2>
            <p className="text-sm text-gray-400 mb-6 line-clamp-3 md:line-clamp-4 leading-relaxed">
              {post.excerpt}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <MetaRow post={post} />
              <Button size="sm" asChild className="group/btn shrink-0">
                <Link href={`/blog/${post.slug}`} prefetch>
                  Read Article
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group"
    >
      <Card className={`overflow-hidden h-full flex flex-col ${cardGlass}`}>
        {post.thumbnail && (
          <div className="relative h-44 overflow-hidden">
            <Image
              src={post.thumbnail}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
          </div>
        )}

        <CardHeader className="pb-2">
          <TagRow tags={post.tags} />
          <h3 className="text-lg font-semibold text-white group-hover:text-amber-300 transition-colors line-clamp-2">
            {post.title}
          </h3>
        </CardHeader>

        <CardContent className="flex-1">
          <p className="text-sm text-gray-400 line-clamp-3 mb-4">
            {post.excerpt}
          </p>
          <MetaRow post={post} />
        </CardContent>

        <CardFooter className="pt-4 border-t border-white/10">
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="w-full group/btn"
          >
            <Link href={`/blog/${post.slug}`} prefetch>
              Read Article
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}