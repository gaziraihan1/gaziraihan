'use client';

import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';

interface BlogHeaderProps {
  totalPosts: number;
}

export function BlogHeader({ totalPosts }: BlogHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-12"
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10">
          <FileText className="w-5 h-5 text-amber-400" />
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
          Blog
        </h1>
      </div>

      <p className="text-gray-400 text-lg max-w-2xl mb-8 leading-relaxed">
        Notes on web development, React, and the occasional lesson I had to learn
        the hard way. Written for myself first, published for everyone.
      </p>

      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-gray-300">
          <FileText className="w-3.5 h-3.5 text-amber-400" />
          {totalPosts} Articles
        </span>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-gray-300">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          Updated regularly
        </span>
      </div>
    </motion.div>
  );
}