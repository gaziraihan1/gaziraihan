import { ArrowUpRight } from 'lucide-react';
import type { UsesSoftware } from '@/types/uses';

interface SoftwareSectionProps {
  software: UsesSoftware[];
}

export function SoftwareSection({ software }: SoftwareSectionProps) {
  if (software.length === 0) return null;

  return (
    <section className="border-t border-line pt-10">
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-mono text-sm text-lime">03</span>
        <h2 className="h-section font-display font-bold text-paper">Software</h2>
      </div>

      <ul className="border-b border-line">
        {software.map((item) => (
          <li
            key={item.id}
            className="grid gap-2 border-t border-line py-6 md:grid-cols-[11rem_1fr] md:gap-10"
          >
            <p className="font-mono text-sm text-lime">{item.category}</p>
            <div>
              <h3 className="text-lg font-semibold text-paper">
                {item.websiteUrl ? (
                  <a
                    href={item.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 transition-colors hover:text-lime"
                  >
                    {item.name}
                    <ArrowUpRight className="h-4 w-4 text-fog transition-colors group-hover:text-lime" />
                  </a>
                ) : (
                  item.name
                )}
              </h3>
              {item.description && (
                <p className="mt-1 max-w-[60ch] leading-relaxed text-fog">{item.description}</p>
              )}
              <p className="mt-2 text-sm text-fog">{item.isPaid ? 'Paid' : 'Free'}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
