'use client';

import { motion } from 'framer-motion';
import { MapPin, Mail, Calendar, Globe } from 'lucide-react';
import Image from 'next/image';
import { siteConfig } from '@/config/site';

export function AboutHero() {
  const email = siteConfig.links.email.replace('mailto:', '');

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="relative order-2 md:order-1"
      >
        <div className="relative aspect-square max-w-md mx-auto">
          <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 bg-white/5">
            <Image
              src="/portfolio-image-for-gaziraihan.png"
              alt="Mohammad Raihan Gazi"
              fill
              className="object-cover"
              fetchpriority="high"
              loading="eager"
              sizes="(max-width: 768px) 100vw, 50vw"
            />

            <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />

            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-sm font-medium text-white">Mohammad Raihan Gazi</p>
              <p className="text-xs text-gray-300">Dhaka, Bangladesh</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="order-1 md:order-2 space-y-6"
      >
        <div>
          <p className="text-indigo-400 font-medium mb-2">About Me</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Hi, I&apos;m Mohammad Raihan Gazi
          </h1>
          <p className="text-xl text-indigo-400">Junior Full-Stack Developer</p>
        </div>

        <p className="text-gray-300 leading-relaxed">
          I&apos;m a full-stack developer from Dhaka, Bangladesh. I enjoy the whole
          journey of building software — designing the interface, writing the
          backend, and making sure the two work together smoothly. Most of my work
          is in React, Next.js, and TypeScript.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
          <div className="flex items-center gap-3 text-gray-400">
            <div className="p-2 rounded-lg bg-white/5 border border-white/10">
              <MapPin className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Location</p>
              <p className="text-sm text-white">Dhaka, Bangladesh</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-gray-400">
            <div className="p-2 rounded-lg bg-white/5 border border-white/10">
              <Mail className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Email</p>
              <p className="text-sm text-white">{email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-gray-400">
            <div className="p-2 rounded-lg bg-white/5 border border-white/10">
              <Calendar className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Availability</p>
              <p className="text-sm text-white">For new opportunities</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-gray-400">
            <div className="p-2 rounded-lg bg-white/5 border border-white/10">
              <Globe className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Work Type</p>
              <p className="text-sm text-white">Remote / Hybrid</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
