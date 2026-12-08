import { iconForName } from '@/lib/list-icons';

interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: number;
  icon?: string | null;
}

interface SkillsVisualizationProps {
  skillsByCategory: Record<string, Skill[]>;
}

/**
 * Skills as grouped name-only icon cards: a framed card with the
 * skill's brand icon in lime on the left and the name set large in
 * the display face beside it. No index number, no detail line — the
 * category heading above each grid carries the category.
 * Proficiency percentages are intentionally never rendered.
 */
export function SkillsVisualization({ skillsByCategory }: SkillsVisualizationProps) {
  const categories = Object.entries(skillsByCategory);
  if (categories.length === 0) return null;

  return (
    <section className="border-t border-line pt-12 md:pt-14">
      <div className="mb-10 flex items-baseline gap-4">
        <span className="font-mono text-sm text-lime">03</span>
        <h2 className="h-section font-display font-bold text-paper">
          Skills &amp; Technologies
        </h2>
      </div>

      <div className="space-y-8">
        {categories.map(([category, skills]) => (
          <div key={category}>
            <h3 className="mb-3 font-mono text-xs font-medium tracking-widest text-lime uppercase">
              {category}
            </h3>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((skill) => {
                const Icon = iconForName(skill.name);
                return (
                  <li
                    key={skill.id}
                    className="group flex min-w-0 items-center gap-3 rounded-lg border border-line bg-panel p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-lime md:p-5"
                  >
                    <Icon
                      aria-hidden="true"
                      className="h-6 w-6 shrink-0 text-lime"
                    />
                    <p className="min-w-0 font-display text-base font-semibold break-words text-paper transition-colors duration-200 group-hover:text-lime md:text-lg">
                      {skill.name}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
