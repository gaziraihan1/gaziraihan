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
            <h3 className="mb-3 font-mono text-xs font-medium tracking-widest text-lime uppercase">
              {category}
            </h3>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((skill, i) => (
                <li
                  key={skill.id}
                  className="group min-w-0 border-l-2 border-lime/40 py-3 pl-4 transition-colors duration-200 hover:border-lime md:pl-5"
                >
                  <div className="transition-transform duration-200 group-hover:translate-x-1">
                    <p className="font-mono text-[11px] tracking-widest text-fog uppercase">
                      {String(i + 1).padStart(2, '0')}
                    </p>
                    <p className="font-display text-xl font-semibold break-words text-paper transition-colors duration-200 group-hover:text-lime md:text-2xl">
                      {skill.name}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
