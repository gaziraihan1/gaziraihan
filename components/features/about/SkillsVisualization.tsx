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
 * Skills as grouped ledger cards: a framed card with a lime top
 * rule, a big faded ghost index number, the skill name set large in
 * the display face, and a mono detail line (index — category) below.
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
              {skills.map((skill, i) => (
                <li
                  key={skill.id}
                  className="group min-w-0 overflow-hidden rounded-lg border border-line bg-panel transition-all duration-200 hover:-translate-y-0.5 hover:border-lime"
                >
                  <span aria-hidden="true" className="block h-[3px] bg-lime" />
                  <div className="p-4 md:p-5">
                    <p className="font-display text-2xl leading-none font-bold text-fog/40 md:text-3xl">
                      {String(i + 1).padStart(2, '0')}
                    </p>
                    <p className="mt-2 font-display text-xl font-semibold break-words text-paper transition-colors duration-200 group-hover:text-lime md:text-2xl">
                      {skill.name}
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] tracking-widest text-fog uppercase">
                      {String(i + 1).padStart(2, '0')} — {category}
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
