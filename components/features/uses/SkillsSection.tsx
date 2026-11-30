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

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
        {categories.map(([category, skills]) => (
          <div key={category}>
            <h3 className="mb-4 font-mono text-xs font-medium tracking-widest text-lime uppercase">
              {category}
            </h3>
            <ul className="border-t border-line">
              {skills.map((skill, i) => (
                <li
                  key={skill.id}
                  className="group flex items-baseline gap-3 border-b border-line py-3 transition-[padding] duration-200 hover:pl-1.5"
                >
                  <span className="font-mono text-xs text-lime">
                    {String(i + 1).padStart(2, '0')}
                  </span>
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
