import { ArrowUpRight } from 'lucide-react';
import type { UseWorkflowItem } from '@/types/uses';

interface WorkflowSectionProps {
  workflow: UseWorkflowItem[];
}

export function WorkflowSection({ workflow }: WorkflowSectionProps) {
  if (!workflow || workflow.length === 0) return null;

  return (
    <section className="border-t border-line pt-10">
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-mono text-sm text-lime">04</span>
        <h2 className="h-section font-display font-bold text-paper">Workflow</h2>
      </div>

      <ul className="border-b border-line">
        {workflow.map((item, index) => (
          <li
            key={`${item.title}-${index}`}
            className="group flex items-baseline gap-4 border-t border-line py-3"
          >
            <span className="font-mono text-xs text-lime">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
            <h3 className="font-display text-base font-medium text-paper">
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 transition-colors hover:text-lime"
                >
                  {item.title}
                  <ArrowUpRight className="h-4 w-4 text-fog transition-colors group-hover:text-lime" />
                </a>
              ) : (
                item.title
              )}
            </h3>
            {item.description && (
              <p className="mt-0.5 max-w-[65ch] text-sm leading-relaxed text-fog">{item.description}</p>
            )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
