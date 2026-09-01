'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { siteConfig } from '@/config/site';

export function CtaSection() {
  return (
    <section className="py-24 container mx-auto px-4 md:px-10 xl:px-14">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="relative rounded-3xl border border-white/10 bg-white/[0.03] overflow-hidden"
      >
        {/* Subtle glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 blur-[100px] pointer-events-none" />

        <div className="relative z-10 p-8 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
          <div className="max-w-xl">
            <p className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-4">
              // let&apos;s connect
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-4">
              Have an idea?
              <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 via-orange-400 to-rose-400">
                Let&apos;s build it.
              </span>
            </h2>
            <p className="text-gray-400 text-lg">
              I&apos;m open to freelance work and new opportunities.
              Tell me about your project — I usually reply within a day.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Button size="lg" asChild className="group">
              <Link href="/contact">
                Start a conversation
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href={siteConfig.links.email}>
                <Mail className="mr-2 h-4 w-4" />
                Email me
              </Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
