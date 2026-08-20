// components/features/home/tech-stack-card.tsx
'use client';

import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import { BentoCard } from '@/components/animations/BentoCard';
import { CardSectionHeader } from '@/components/features/home/CardSectionHeader';
import { useMemo } from 'react';
import { TechSkill } from '@/types/skills';

interface TechStackCardProps {
  skills: TechSkill[];
}

export function TechStackCard({ skills }: TechStackCardProps) {
  const topSkills = useMemo(
    () => [...skills].sort((a, b) => b.proficiency - a.proficiency).slice(0, 6),
    [skills]
  );

  const categoryCount = useMemo(
    () => new Set(skills.map((skill) => skill.category)).size,
    [skills]
  );

  return (
    <div className="md:col-span-1 md:row-span-1">
      <BentoCard accent="amber" className="h-full">
        <div className="flex flex-col h-full">
          <CardSectionHeader
            icon={<Code2 className="w-4 h-4" />}
            title="Tech Stack"
            accent="amber"
            action={{ label: 'See everything I use', href: '/uses' }}
          />

          {skills.length === 0 ? (
            <p className="text-sm text-gray-400">Skills coming soon...</p>
          ) : (
            <div className="flex-1 space-y-3.5">
              {topSkills.map((skill, index) => (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.03 }}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-gray-200">{skill.name}</span>
                    <span className="text-xs text-gray-500 tabular-nums">{skill.proficiency}%</span>
                  </div>
                  <div
                    className="h-1.5 rounded-full bg-white/5 overflow-hidden"
                    role="progressbar"
                    aria-valuenow={skill.proficiency}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${skill.name} proficiency`}
                  >
                    <motion.div
                      className="h-full rounded-full bg-linear-to-r from-amber-500/80 to-amber-400"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.proficiency}%` }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.03 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gray-500">
            <span>{topSkills.length > 0 ? `${skills.length} tools mastered` : 'Tools'}</span>
            <span>{categoryCount} categories</span>
          </div>
        </div>
      </BentoCard>
    </div>
  );
}