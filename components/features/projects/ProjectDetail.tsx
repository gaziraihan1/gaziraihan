'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Calendar, Clock, GitGraph, Star } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ProjectMetrics } from './ProjectMetrics';
import { ProjectMarkdown } from './ProjectMarkdown';
import { ProjectGallery } from './ProjectGallery';
import { ProjectNavigation } from './ProjectNavigation';

import type { ProjectDetailProps, ProjectTag } from '@/types/project';

const statusStyles: Record<string, { label: string; dot: string }> = {
  LIVE: { label: 'Live', dot: 'bg-emerald-500' },
  IN_PROGRESS: { label: 'In Progress', dot: 'bg-amber-400' },
  ARCHIVED: { label: 'Archived', dot: 'bg-gray-500' },
};

function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
  }).format(new Date(date));
}

export function ProjectDetail({ project, previousProject, nextProject }: ProjectDetailProps) {
  const status = statusStyles[project.status] ?? { label: project.status, dot: 'bg-gray-500' };

  return (
    <article className="min-h-screen">
      {/* Back Button */}
      <div className="container mx-auto px-4 py-16">
        <Button variant="ghost" size="sm" asChild className="gap-2">
          <Link href="/projects">
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Link>
        </Button>
      </div>

      {/* Hero */}
      <section className="container mx-auto px-4 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl mx-auto"
        >
          <div className="mb-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map((tag: ProjectTag) => (
                <Badge
                  key={tag.id}
                  variant="outline"
                  style={{ borderColor: (tag.color || '#ffffff') + '40', color: tag.color || '#ffffff' }}
                >
                  {tag.name}
                </Badge>
              ))}
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
              {project.title}
            </h1>

            <p className="text-xl text-gray-400 max-w-3xl leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Meta Info */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-500 mb-8 pb-8 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-400/70" />
              <span>Published {formatDate(project.createdAt)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400/70" />
              <span>Case Study</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${status.dot}`} />
              <span>{status.label}</span>
            </div>
          </div>

          <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 mb-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          </div>

          <div className="flex flex-wrap gap-4 mb-16">
            {project.demoUrl && (
              <Button asChild size="lg">
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View Live Demo
                </a>
              </Button>
            )}
            {project.repoUrl && (
              <Button variant="outline" size="lg" asChild>
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  <GitGraph className="mr-2 h-4 w-4" />
                  View Source Code
                </a>
              </Button>
            )}
          </div>
        </motion.div>
      </section>

      {project.metrics.length > 0 && (
        <section className="bg-white/5 border-y border-white/10 py-16 mb-16">
          <div className="container mx-auto px-4">
            <ProjectMetrics metrics={project.metrics} />
          </div>
        </section>
      )}

      <section className="container mx-auto px-4 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <aside className="lg:col-span-4 lg:order-2">
            <div className="sticky top-24 space-y-8">
              <Card className="rounded-2xl border-white/10 bg-white/[0.04]">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-lg font-semibold text-white">Project Overview</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <p className="text-gray-500">Status</p>
                      <p className="flex items-center gap-2 text-white">
                        <span className={`w-2 h-2 rounded-full ${status.dot}`} />
                        {status.label}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-gray-500">Timeline</p>
                      <p className="text-white text-right">
                        {project.startDate ? formatDate(project.startDate) : formatDate(project.createdAt)}
                        {' — '}
                        {project.isCurrent
                          ? 'Present'
                          : project.endDate
                            ? formatDate(project.endDate)
                            : '—'}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-gray-500">Published</p>
                      <p className="text-white">{formatDate(project.createdAt)}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-gray-500">Featured</p>
                      <p className="flex items-center gap-1.5 text-white">
                        <Star className={`w-3.5 h-3.5 ${project.featured ? 'text-amber-400' : 'text-gray-600'}`} />
                        {project.featured ? 'Yes' : 'No'}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-2xl border-white/10 bg-white/[0.04]">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-lg font-semibold text-white">Technologies</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag: ProjectTag) => (
                      <Badge
                        key={tag.id}
                        variant="outline"
                        className="text-xs"
                        style={{ borderColor: (tag.color || '#ffffff') + '40', color: tag.color || '#ffffff' }}
                      >
                        {tag.name}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </aside>

          <div className="lg:col-span-8 lg:order-1">
            <ProjectMarkdown content={project.description} />
          </div>
        </div>
      </section>

      {project.images && project.images.length > 0 && (
        <section className="container mx-auto px-4 mb-16">
          <h2 className="text-2xl font-bold text-white mb-8">Project Gallery</h2>
          <ProjectGallery images={project.images} />
        </section>
      )}

      <section className="container mx-auto px-4 mb-20">
        <ProjectNavigation previous={previousProject} next={nextProject} />
      </section>
    </article>
  );
}