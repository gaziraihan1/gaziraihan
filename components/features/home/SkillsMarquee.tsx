'use client';

import { TechSkill } from '@/types/skills';

interface SkillsMarqueeProps {
  skills: TechSkill[];
}

const categoryColors: Record<string, string> = {
  Frontend: 'text-amber-400',
  Backend: 'text-emerald-400',
  Database: 'text-purple-400',
  Design: 'text-rose-400',
  DevOps: 'text-orange-400',
  Mobile: 'text-blue-400',
  Other: 'text-gray-400',
};

export function SkillsMarquee({ skills }: SkillsMarqueeProps) {
  if (skills.length === 0) return null;

  const doubled = [...skills, ...skills];

  return (
    <section className="py-12 border-y border-white/5 overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 xl:px-4 mb-6">
        <p className="text-xs font-mono text-gray-600 uppercase tracking-widest">
          // skills & tools
        </p>
      </div>

      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#100e0b] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#100e0b] to-transparent z-10 pointer-events-none" />

        {/* Scrolling track */}
        <div className="flex gap-3 animate-marquee whitespace-nowrap">
          {doubled.map((skill, i) => (
            <div
              key={`${skill.id}-${i}`}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] shrink-0 hover:bg-white/[0.06] hover:border-white/20 transition-colors group"
            >
              <span className={`text-xs font-mono ${categoryColors[skill.category] || 'text-gray-400'}`}>
                {skill.category.slice(0, 3).toUpperCase()}
              </span>
              <span className="text-sm text-gray-300 group-hover:text-white transition-colors">
                {skill.name}
              </span>
              <span className="text-[10px] text-gray-600 font-mono">
                {skill.proficiency}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
