import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ExperienceItem } from '@/types/experience';
import { GitHubStats } from '@/components/features/home/GithubStatsCard';
import { siteConfig } from '@/config/site';

interface ExperienceSectionProps {
  experience: ExperienceItem[];
  githubStats: GitHubStats;
}

function formatDate(date: Date | null) {
  if (!date) return 'Present';
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}

export function ExperienceSection({ experience, githubStats }: ExperienceSectionProps) {
  const hasGitHubNumbers =
    githubStats.publicRepos > 0 || githubStats.followers > 0 || githubStats.totalStars > 0;

  return (
    <section className="border-t border-line">
      <div className="wrap section-pad">
      <div className="mb-10 flex md:mb-12 items-baseline gap-4">
        <span className="font-mono text-sm text-lime">03</span>
        <h2 className="h-section font-display font-bold text-paper">
          Experience
        </h2>
      </div>

      <div className="border-b border-line">
        {experience.map((job) => (
          <article
            key={job.id}
            className="grid gap-4 border-t border-line py-10 md:grid-cols-[11rem_1fr] md:gap-10"
          >
            <p className="font-mono text-sm text-fog">
              {formatDate(job.startDate)} — {job.isCurrent ? 'Present' : formatDate(job.endDate)}
            </p>

            <div>
              <h3 className="text-xl font-bold text-paper">
                {job.role}
                {job.isCurrent && <span className="text-lime"> — current</span>}
              </h3>
              <p className="mt-1 text-fog">
                {job.company}
                {job.location && <span> · {job.location}</span>}
              </p>

              {job.description && (
                <p className="mt-4 max-w-[65ch] leading-relaxed text-fog">{job.description}</p>
              )}

              {job.highlights.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {job.highlights.map((highlight, i) => (
                    <li key={i} className="flex max-w-[65ch] gap-2.5 leading-relaxed text-fog">
                      <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 bg-lime" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}

              {job.technologies.length > 0 && (
                <p className="mt-5 text-sm text-fog">{job.technologies.join(' · ')}</p>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-[11rem_1fr] md:gap-10">
        <p className="font-mono text-sm text-fog">Open source</p>
        <div>
          <p className="max-w-[65ch] leading-relaxed text-fog">
            I write in the open. Most of my projects live on GitHub — feel free
            to look through the code.
          </p>
          {hasGitHubNumbers && (
            <p className="mt-3 text-paper">
              {githubStats.publicRepos} public repositories · {githubStats.followers}{' '}
              followers · {githubStats.totalStars} stars
            </p>
          )}
          {githubStats.topRepos && githubStats.topRepos.length > 0 && (
            <ul className="mt-4 space-y-1">
              {githubStats.topRepos.map((repo) => (
                <li key={repo.url}>
                  <Link
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-11 items-center gap-1.5 text-fog transition-colors hover:text-lime"
                  >
                    <span className="font-mono text-sm">{repo.name}</span>
                    {repo.language && <span className="text-sm">· {repo.language}</span>}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-2 inline-flex min-h-11 items-center gap-1.5 font-medium text-lime"
          >
            View GitHub profile
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </div>
    </section>
  );
}
