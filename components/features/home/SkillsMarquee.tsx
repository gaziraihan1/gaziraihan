import { TechSkill } from '@/types/skills';

interface SkillsMarqueeProps {
  skills: TechSkill[];
}

/**
 * The Stack — skills grouped as ledger cards: a framed card with a
 * lime top rule, a big faded ghost index number, the skill name set
 * large in the display face, and a mono detail line (index —
 * group/category) below the name.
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
            <h3 className="mb-3 font-mono text-xs font-medium tracking-widest text-lime uppercase">
              {group.label}
            </h3>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {group.skills.map((skill, i) => {
                const detail =
                  group.label === 'Data & Tools'
                    ? `${String(i + 1).padStart(2, '0')} — ${skill.category}`
                    : `${String(i + 1).padStart(2, '0')} — ${group.label}`;
                return (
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
                        {detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
    </section>
  );
}
