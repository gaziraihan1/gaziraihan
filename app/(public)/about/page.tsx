// app/(public)/about/page.
import { Suspense } from 'react';
import { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { prisma } from '@/lib/prisma';
import { cachedQuery } from '@/lib/cache';
import { AboutHero } from '@/components/features/about/AboutHero';
import { AboutBio } from '@/components/features/about/AboutBio';
import { ExperienceTimeline } from '@/components/features/about/ExperienceTimeline';
import { SkillsVisualization } from '@/components/features/about/SkillsVisualization';
import { PersonalInterests } from '@/components/features/about/PersonalInterests';
import { ResumeDownload } from '@/components/features/about/ResumeDownload';
import { AboutSkeleton } from '@/components/features/about/AboutSkeleton';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn more about my journey, experience, and what drives me as a Full-stack Web Developer & UI/UX Developer.',
  openGraph: {
    title: `About | ${siteConfig.name}`,
    description: 'Learn more about my journey and experience.',
    url: `${siteConfig.url}/about`,
    siteName: siteConfig.name,
    images: [siteConfig.ogImage],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `About | ${siteConfig.name}`,
    description: 'Learn more about my journey and experience.',
    images: [siteConfig.ogImage],
  },
};
export const revalidate = 3600; // 24 hours

const ABOUT_CACHE_KEYS = {
  SKILLS: 'about:skills',
  EXPERIENCE: 'about:experience',
  SITE_CONFIG: 'about:siteConfig',
} as const;

const SKILLS_CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours
const EXPERIENCE_CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours
const CONFIG_CACHE_TTL = 7 * 24 * 60 * 60 * 1000; // 7 days (site config changes rarely)

async function getSkills() {
  return cachedQuery(
    ABOUT_CACHE_KEYS.SKILLS,
    async () => {
      const skills = await prisma.skill.findMany({
        select: {
          id: true,
          name: true,
          category: true,
          icon: true,
          proficiency: true,
          order: true,
        },
        orderBy: [{ category: 'asc' }, { order: 'asc' }],
      });

      const skillsByCategory = skills.reduce((acc, skill) => {
        if (!acc[skill.category]) {
          acc[skill.category] = [];
        }
        acc[skill.category].push(skill);
        return acc;
      }, {} as Record<string, typeof skills>);

      return { skills, skillsByCategory };
    },
    SKILLS_CACHE_TTL
  );
}

async function getExperience() {
  return cachedQuery(
    ABOUT_CACHE_KEYS.EXPERIENCE,
    async () => {
      const experience = await prisma.experience.findMany({
        select: {
          id: true,
          company: true,
          role: true,
          location: true,
          startDate: true,
          endDate: true,
          isCurrent: true,
          description: true,
          highlights: true,
          technologies: true,
          order: true,
        },
        orderBy: [{ order: 'asc' }],
      });

      return experience;
    },
    EXPERIENCE_CACHE_TTL
  );
}

async function getSiteConfig() {
  return cachedQuery(
    ABOUT_CACHE_KEYS.SITE_CONFIG,
    async () => {
      const config = await prisma.siteConfig.findMany({
        select: {
          key: true,
          value: true,
        },
      });

      const configMap = Object.fromEntries(
        config.map((c) => [c.key, c.value])
      );

      return configMap;
    },
    CONFIG_CACHE_TTL
  );
}

async function getAboutData() {
  try {
    const [skillsData, experience, siteConfig] = await Promise.all([
      getSkills(),
      getExperience(),
      getSiteConfig(),
    ]);

    return {
      ...skillsData,
      experience,
      siteConfig,
    };
  } catch (error) {
    console.error('Error fetching about page data:', error);
    return { 
      skills: [], 
      skillsByCategory: {}, 
      experience: [], 
      siteConfig: {} 
    };
  }
}


export default async function AboutPage() {
  const data = await getAboutData();


  return (
    <div className="container mx-auto px-4 py-16 overflow-hidden md:py-24">
      <div className="max-w-5xl mx-auto space-y-24">
        <AboutHero />

        <AboutBio />

        <Suspense fallback={<AboutSkeleton section="experience" />}>
          <ExperienceTimeline experience={data.experience} />
        </Suspense>

        <Suspense fallback={<AboutSkeleton section="skills" />}>
          <SkillsVisualization skillsByCategory={data.skillsByCategory} />
        </Suspense>

        <PersonalInterests />

        <ResumeDownload />
      </div>
    </div>
  );
}
