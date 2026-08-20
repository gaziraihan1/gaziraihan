'use client';

import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function ResumeDownload() {
  return (
    <section>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden bg-linear-to-br from-indigo-500/10 via-purple-500/10 to-cyan-500/10 border border-white/10 rounded-3xl p-8 md:p-12"
      >
        <div className="relative z-10 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Have a project in mind?
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            I&apos;m open to freelance work and full-time roles. If you think I
            could help, let&apos;s talk — no pressure, just a conversation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="group">
              <Link href="/contact">
                <Mail className="mr-2 h-4 w-4" />
                Start a conversation
              </Link>
            </Button>

            <Button size="lg" variant="outline" asChild>
              <Link href="/projects">
                See my work
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
