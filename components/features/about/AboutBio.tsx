'use client';

import { motion } from 'framer-motion';
import { Quote, Code2, Palette, Lightbulb } from 'lucide-react';

export function AboutBio() {
  return (
    <section className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative"
      >
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12">
          <Quote className="w-8 h-8 text-indigo-400 mb-4" />
          <blockquote className="text-xl md:text-2xl text-gray-300 leading-relaxed italic">
            &quot;My rule is simple: if it&apos;s slow or confusing, it&apos;s not
            done yet. I&apos;d rather ship something small and solid than something
            big and fragile.&quot;
          </blockquote>
          <p className="mt-6 text-gray-500">— How I work</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-6"
        >
          <div className="p-3 rounded-xl bg-indigo-500/10 w-fit mb-4">
            <Code2 className="w-6 h-6 text-indigo-400" />
          </div>
          <h2 className="text-lg font-semibold text-white mb-2">Code I'm proud of</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            I write code that&apos;s easy to read and easy to change. When something
            breaks, I fix the cause, not the symptom.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-6"
        >
          <div className="p-3 rounded-xl bg-cyan-500/10 w-fit mb-4">
            <Palette className="w-6 h-6 text-cyan-400" />
          </div>
          <h2 className="text-lg font-semibold text-white mb-2">Details I notice</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            I spend time on the small stuff — spacing, loading states, focus states.
            They&apos;re the details people feel even when they don&apos;t see them.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-6"
        >
          <div className="p-3 rounded-xl bg-purple-500/10 w-fit mb-4">
            <Lightbulb className="w-6 h-6 text-purple-400" />
          </div>
          <h2 className="text-lg font-semibold text-white mb-2">Problems I dig into</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Give me a messy problem and I&apos;ll keep pulling at it until it makes
            sense. I like untangling old code as much as building something new.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
