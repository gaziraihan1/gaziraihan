import type { UsesSkill } from '@/types/uses';

interface SkillsSectionProps {
  skillsByCategory: Record<string, UsesSkill[]>;
}

/**
 * Skills as a plain grouped text index.
 * Proficiency percentages are intentionally never rendered.
 */
export function SkillsSection({ skillsByCategory }: SkillsSectionProps) {
  const categories = Object.entries(skillsByCategory);
  if (categories.length === 0) return null;

  return (
    <section className="border-t border-line pt-10">
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-mono text-sm text-lime">01</span>
        <h2 className="h-section font-display font-bold text-paper">Skills</h2>
      </div>

      <div className="space-y-8">
        {categories.map(([category, skills]) => (
          <div key={category}>
            <h3 className="mb-2 font-mono text-xs font-medium tracking-widest text-lime uppercase">
              {category}
            </h3>
            <ul className="border-t border-line">
              {skills.map((skill, i) => (
                <li
                  key={skill.id}
                  className="group flex items-center gap-3 border-b border-line py-2 transition-colors duration-200 hover:bg-lime/5"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-line font-mono text-[11px] text-lime transition-colors duration-200 group-hover:border-lime">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true" className="h-px w-0 shrink-0 bg-lime transition-all duration-200 group-hover:w-4" />
                  <span className="font-display font-medium text-paper transition-colors group-hover:text-lime">
                    {skill.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
