import { ExperienceItem } from '@/types/experience';

interface ExperienceTimelineProps {
  experience: ExperienceItem[];
}

function formatDate(date: Date | null) {
  if (!date) return 'Present';
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}

export function ExperienceTimeline({ experience }: ExperienceTimelineProps) {
  return (
    <section className="border-t border-line pt-12 md:pt-14">
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-mono text-sm text-lime">02</span>
        <h2 className="h-section font-display font-bold text-paper">Experience</h2>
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
    </section>
  );
}
