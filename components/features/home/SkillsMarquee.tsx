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
    <section className="wrap section-pad">
      <div className="mb-12 flex items-baseline gap-4">
        <span className="font-mono text-sm text-lime">02</span>
        <h2 className="text-3xl font-bold tracking-tight text-paper md:text-4xl">
          The Stack
        </h2>
      </div>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
        {groups.map((group) => (
          <div key={group.label}>
            <h3 className="mb-2 text-base font-semibold text-paper">{group.label}</h3>
            <ul>
              {group.skills.map((skill) => (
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
