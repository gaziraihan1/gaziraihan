'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { BentoCard } from '@/components/animations/BentoCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { useMobile } from '@/hooks/useMobile';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 100,
      damping: 12,
    },
  },
};

const focusAreas = ['React', 'Next.js', 'TypeScript'];

export function HeroCard() {
  const isMobile = useMobile();

  // On mobile, use simple fade instead of complex spring animations
  const mobileVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.3 }
    }
  };

  const currentVariants = isMobile ? mobileVariants : containerVariants;
  const currentItemVariants = isMobile ? mobileVariants : itemVariants;

  return (
    <div className="md:col-span-2 md:row-span-2">
      <BentoCard accent="orange" className="h-full">
        <motion.div
          className="flex flex-col justify-center h-full"
          variants={currentVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={currentItemVariants} className="mb-6">
            <Badge variant="secondary" className="gap-2 px-3 py-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Open to new opportunities
            </Badge>
          </motion.div>

          <motion.h1
            variants={currentItemVariants}
            className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight leading-tight"
          >
            I build web apps that{' '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 via-orange-400 to-rose-400">
              actually work
            </span>{' '}
            for people.
          </motion.h1>

          <motion.p
            variants={currentItemVariants}
            className="text-gray-400 text-lg md:text-xl mb-8 max-w-xl leading-relaxed"
          >
            I&apos;m Raihan, a full-stack developer in Dhaka, Bangladesh. I take
            ideas from database to pixel using React, Next.js, and TypeScript —
            and I care about the details in between.
          </motion.p>

          <motion.div variants={currentItemVariants} className="flex flex-wrap gap-4">
            <Button size="lg" asChild className="group">
              <Link href="/projects">
                View My Work
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>

            <Button size="lg" variant="outline" asChild>
              <Link href="/contact">
                <Mail className="mr-2 h-4 w-4" />
                Contact Me
              </Link>
            </Button>
          </motion.div>

          <motion.div
            variants={currentItemVariants}
            className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-2"
          >
            <span className="text-xs text-gray-500 mr-1">Focused on</span>
            {focusAreas.map((area) => (
              <span
                key={area}
                className="text-xs font-medium px-2.5 py-1 rounded-full border border-white/10 bg-white/5 text-gray-300"
              >
                {area}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </BentoCard>
    </div>
  );
}