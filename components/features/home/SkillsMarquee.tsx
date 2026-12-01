import { TechSkill } from '@/types/skills';

interface SkillsMarqueeProps {
  skills: TechSkill[];
}

/**
 * The Stack — skills grouped as a plain text index.
 * (This file previously rendered the scrolling skills marquee with
 * proficiency percentages; the redesign replaces it with grouped
 * lists. The component name is kept so app/page.tsx is unchanged.
 * Proficiency values are intentionally never rendered.)
 */
const GROUP_ORDER: Array<{ label: string; categories: string[] }> = [
  { label: 'Frontend', categories: ['Frontend'] },
  { label: 'Backend', categories: ['Backend'] },
  { label: 'Data & Tools', categories: ['Database', 'Data', 'Other', 'DevOps', 'Tools'] },
];

export function SkillsMarquee({ skills }: SkillsMarqueeProps) {
  if (skills.length === 0) return null;

  const groups = GROUP_ORDER.map((group) => ({
    label: group.label,
    skills: skills.filter((skill) => group.categories.includes(skill.category)),
  })).filter((group) => group.skills.length > 0);

  // Any category not covered above still shows, under its own name.
  const covered = new Set(GROUP_ORDER.flatMap((group) => group.categories));
  const extraCategories = [...new Set(skills.map((skill) => skill.category))].filter(
    (category) => !covered.has(category)
  );
  for (const category of extraCategories) {
    groups.push({
      label: category,
      skills: skills.filter((skill) => skill.category === category),
    });
  }

  return (
    <section className="border-t border-line bg-panel">
      <div className="wrap section-pad">
      <div className="mb-10 flex items-baseline gap-4 md:mb-12">
        <span className="font-mono text-sm text-lime">02</span>
        <h2 className="h-section font-display font-bold text-paper">
          The Stack
        </h2>
      </div>

      <div className="space-y-8">
        {groups.map((group) => (
          <div key={group.label}>
            <h3 className="mb-2 font-mono text-xs font-medium tracking-widest text-lime uppercase">
              {group.label}
            </h3>
            <ul className="border-t border-line">
              {group.skills.map((skill, i) => (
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
                  {group.label === 'Data & Tools' && (
                    <span className="ml-auto font-mono text-[11px] tracking-widest text-fog uppercase">
                      {skill.category}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
    </section>
  );
}
