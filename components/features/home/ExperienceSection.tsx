'use client';

import { motion } from 'framer-motion';
import { Briefcase, Star, GitFork, Code, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ExperienceItem } from '@/types/experience';
import { GitHubStats } from '@/components/features/home/GithubStatsCard';
import Link from 'next/link';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
  githubStats: GitHubStats;
}

function formatNumber(num: number | undefined | null): string {
  const safeNum = Number(num);
  if (!Number.isFinite(safeNum)) return '0';
  if (safeNum >= 1_000_000) return (safeNum / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (safeNum >= 1_000) return (safeNum / 1_000).toFixed(1).replace(/\.0$/, '') + 'k';
  return safeNum.toString();
}

function formatDate(date: Date | null) {
  if (!date) return 'Present';
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}

const USERNAME = process.env.NEXT_PUBLIC_GITHUB_USERNAME ?? 'gaziraihan1';

export function ExperienceSection({ experience, githubStats }: ExperienceSectionProps) {
  return (
    <section className="py-24 container mx-auto px-4 md:px-10 xl:px-14">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
        {/* Experience - takes 3 columns */}
        <div className="lg:col-span-3">
          <div className="mb-12">
            <p className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-3">
              // experience
            </p>
            <div className="flex items-end justify-between">
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                Where I&apos;ve Worked
              </h2>
              <Link
                href="/about"
                className="group text-sm text-amber-300/80 hover:text-amber-200 transition-colors"
              >
                Full timeline
                <span className="inline-block ml-1 transition-transform group-hover:translate-x-0.5">→</span>
              </Link>
            </div>
          </div>

          <div className="space-y-0">
            {experience.map((job, index) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group relative pl-8 pb-10 last:pb-0 border-l border-white/10 hover:border-amber-400/30 transition-colors"
              >
                {/* Dot */}
                <div className="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full border-2 border-[#100e0b] bg-white/20 group-hover:bg-amber-400 group-hover:border-amber-400 transition-colors" />

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-semibold text-white">
                      {job.role}
                    </h3>
                    {job.isCurrent && (
                      <Badge className="text-[10px] px-1.5 py-0 bg-emerald-500/15 text-emerald-400 border-emerald-500/20">
                        Current
                      </Badge>
                    )}
                  </div>

                  <p className="text-sm text-gray-400">
                    {job.company}
                    {job.location && <span className="text-gray-600"> · {job.location}</span>}
                  </p>

                  <p className="text-xs text-gray-600 font-mono">
                    {formatDate(job.startDate)} — {formatDate(job.endDate)}
                  </p>

                  {job.highlights.length > 0 && (
                    <ul className="text-sm text-gray-500 space-y-1 mt-3">
                      {job.highlights.slice(0, 2).map((highlight, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-amber-400/60 mt-1.5 text-[10px]">▸</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* GitHub stats - takes 2 columns */}
        <div className="lg:col-span-2">
          <div className="mb-12">
            <p className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-3">
              // open source
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              GitHub
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 space-y-6"
          >
            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-white font-mono tabular-nums">
                  {formatNumber(githubStats.followers)}
                </p>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">Followers</p>
              </div>
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-white font-mono tabular-nums">
                  {formatNumber(githubStats.publicRepos)}
                </p>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">Repos</p>
              </div>
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-amber-400 font-mono tabular-nums">
                  {formatNumber(githubStats.totalStars)}
                </p>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">Stars</p>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-white/10" />

            {/* Top repos */}
            {githubStats.topRepos && githubStats.topRepos.length > 0 && (
              <div className="space-y-3">
                <p className="text-xs text-gray-600 font-mono uppercase tracking-wider">Top Repos</p>
                {githubStats.topRepos.map((repo, index) => (
                  <Link
                    key={repo.url || index}
                    href={repo.url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between group/repo p-2 -mx-2 rounded-lg hover:bg-white/[0.04] transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white group-hover/repo:text-amber-300 transition-colors truncate">
                        {repo.name}
                      </p>
                      {repo.language && (
                        <p className="text-[10px] text-gray-600">{repo.language}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-amber-400/80 shrink-0 ml-3">
                      <Star className="w-3 h-3" />
                      <span className="text-xs font-mono">{formatNumber(repo.stars)}</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* Profile link */}
            <Link
              href={`https://github.com/${USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-lg border border-white/10 text-sm text-gray-400 hover:text-white hover:border-white/20 hover:bg-white/[0.04] transition-all"
            >
              View Profile
              <ExternalLink className="w-3 h-3" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
