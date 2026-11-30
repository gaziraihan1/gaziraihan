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
    <section>
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-mono text-sm text-lime">01</span>
        <h2 className="text-3xl font-bold tracking-tight text-paper">Skills</h2>
      </div>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
        {categories.map(([category, skills]) => (
          <div key={category}>
            <h3 className="mb-2 text-base font-semibold text-paper">{category}</h3>
            <ul>
              {skills.map((skill) => (
                <li
                  key={skill.id}
                  className="border-b border-line py-2.5 text-fog last:border-b-0"
                >
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
