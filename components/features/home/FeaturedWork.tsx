'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, GitBranch } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import Image from 'next/image';

interface FeaturedWorkProps {
  projects: Array<{
    id: string;
    title: string;
    slug: string;
    summary: string;
    thumbnail: string;
    tags: Array<{ name: string; color: string }>;
    metrics: Array<{ label: string; value: string }>;
    demoUrl?: string | null;
    repoUrl?: string | null;
  }>;
}

export function FeaturedWork({ projects }: FeaturedWorkProps) {
  if (projects.length === 0) return null;

  return (
    <section className="py-24 container mx-auto px-4 md:px-10 xl:px-14">
      {/* Section header */}
      <div className="flex items-end justify-between mb-16">
        <div>
          <p className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-3">
            // selected work
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Featured Projects
          </h2>
        </div>
        <Link
          href="/projects"
          className="group flex items-center gap-1.5 text-sm text-amber-300/80 hover:text-amber-200 transition-colors"
        >
          View all
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
        {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <Link href={`/projects/${project.slug}`} className="block">
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] hover:border-white/20 transition-all duration-300">
                  {/* Image */}
                  <div className="relative overflow-hidden aspect-video">
                    <Image
                      src={project.thumbnail}
                      alt={project.title}
                      fill
                      loading="lazy"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    {/* Gradient overlay - stronger bottom for text readability */}
                    <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-black/10" />

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Content overlay */}
                    <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                      {/* Backdrop blur panel behind text */}
                      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/95 via-black/70 to-transparent pointer-events-none" />

                      {/* Tags */}
                      <div className="relative flex flex-wrap gap-1.5 mb-3">
                        {project.tags.slice(0, 3).map((tag) => (
                          <Badge
                            key={tag.name}
                            variant="secondary"
                            className="text-[10px] px-2 py-0.5 bg-black/40 backdrop-blur-sm border-white/10 text-white/80"
                          >
                            {tag.name}
                          </Badge>
                        ))}
                      </div>

                      {/* Title */}
                      <h3 className="relative font-bold text-xl text-white mb-2 group-hover:text-amber-300 transition-colors drop-shadow-lg">
                        {project.title}
                      </h3>

                      {/* Summary */}
                      <p className="relative text-sm text-gray-300 line-clamp-2 mb-4 drop-shadow-md">
                        {project.summary}
                      </p>

                      {/* Metrics row */}
                      {project.metrics.length > 0 && (
                        <div className="relative flex gap-4 mb-4">
                          {project.metrics.slice(0, 2).map((metric) => (
                            <div key={metric.label}>
                              <p className="text-amber-400 font-bold font-mono text-sm">{metric.value}</p>
                              <p className="text-[10px] text-gray-500 uppercase tracking-wider">{metric.label}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Links */}
                      <div className="relative flex items-center gap-3">
                        <span className="text-xs font-medium text-amber-300/90 flex items-center gap-1">
                          View Case Study
                          <ArrowUpRight className="w-3 h-3" />
                        </span>
                        {project.demoUrl && (
                          <span className="text-gray-500 hover:text-white transition-colors">
                            <ExternalLink className="w-3.5 h-3.5" />
                          </span>
                        )}
                        {project.repoUrl && (
                          <span className="text-gray-500 hover:text-white transition-colors">
                            <GitBranch className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
        ))}
      </div>
    </section>
  );
}
