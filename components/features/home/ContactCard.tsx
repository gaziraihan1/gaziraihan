'use client';

import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';
import { BentoCard } from '@/components/animations/BentoCard';
import { Button } from '@/components/ui/button';
import { CardSectionHeader } from '@/components/features/home/CardSectionHeader';
import { siteConfig } from '@/config/site';
import Link from 'next/link';

export function ContactCard() {
  return (
    <div className="md:col-span-1 md:row-span-1">
      <BentoCard accent="orange" className="h-full">
        <motion.div
          className="flex flex-col justify-center h-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <CardSectionHeader
            icon={<Mail className="w-4 h-4" />}
            title="Say hello"
            accent="orange"
          />

          <p className="text-gray-400 text-sm mb-6">
            Have a project in mind, or just want to talk shop? I usually reply within
            a day or two.
          </p>

          <div className="space-y-3 mt-auto">
            <Link
              href={siteConfig.links.email}
              className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-amber-400" />
              <span className="break-all">{siteConfig.links.email.replace('mailto:', '')}</span>
            </Link>

            <Button className="w-full" size="sm" asChild>
              <Link href="/contact">
                Send Message
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </BentoCard>
    </div>
  );
}