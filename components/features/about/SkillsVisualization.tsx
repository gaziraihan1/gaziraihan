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
 * Skills as a plain grouped text index.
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
            <h3 className="mb-2 font-mono text-xs font-medium tracking-widest text-lime uppercase">
              {category}
            </h3>
            <ul>
              {skills.map((skill, i) => (
                <li key={skill.id} className="group flex items-baseline py-2">
                  <span className="font-display text-lg font-medium text-paper transition-all duration-200 group-hover:translate-x-1 group-hover:text-lime">
                    <sup className="mr-2 font-mono text-[11px] font-normal text-lime">
                      {String(i + 1).padStart(2, '0')}
                    </sup>
                    {skill.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mx-3 min-w-8 flex-1 border-b-2 border-dotted border-line transition-colors duration-200 group-hover:border-lime"
                  />
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-lime" />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
