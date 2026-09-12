'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { siteConfig } from '@/config/site';

const roles = [
  'Full-Stack Developer',
  'React & Next.js Specialist',
  'TypeScript Enthusiast',
  'UI/UX Thinker',
];

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      timeout = setTimeout(
        () => {
          setDisplayText(
            isDeleting
              ? currentRole.substring(0, displayText.length - 1)
              : currentRole.substring(0, displayText.length + 1)
          );
        },
        isDeleting ? 30 : 60
      );
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section className="container mx-auto relative min-h-screen flex items-center overflow-hidden">
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/6 w-72 h-72 rounded-full bg-orange-500/5 blur-[100px] pointer-events-none" />

      <div className="w-full px-6 md:px-10 lg:px-14 py-24 relative z-10">
        <div className=" ">
          <div className="grid grid-cols-1 xl:grid-cols-2  gap-12 lg:gap-16 items-center">
            {/* Left - Text */}
            <div className="">
              <div className="flex items-center gap-2 mb-8">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                <span className="text-sm text-emerald-400/90 font-medium">Available for work</span>
              </div>

              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-[0.92] mb-8">
                I build things
                <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-300 via-orange-400 to-rose-400">
                  for the web.
                </span>
              </h1>

              <div className="flex items-center gap-3 mb-10">
                <span className="text-gray-500 font-mono text-sm">&gt;</span>
                <span className="font-mono text-lg md:text-xl text-gray-300">
                  {displayText}
                  <span className="inline-block w-0.5 h-5 bg-amber-400 ml-0.5 animate-pulse" />
                </span>
              </div>

              <p className="text-gray-400 text-lg md:text-xl max-w-xl leading-relaxed mb-12">
                {siteConfig.name.split(' ')[1]}, a developer in{' '}
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-amber-400/70" />
                  Dhaka
                </span>
                {' '}— turning ideas into performant, polished web applications with
                React, Next.js, and TypeScript.
              </p>

              <div className="flex flex-wrap gap-4">
                <Button size="lg" asChild className="group">
                  <Link href="/projects">
                    See my work
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href={siteConfig.links.email}>
                    <Mail className="mr-2 h-4 w-4" />
                    Get in touch
                  </Link>
                </Button>
              </div>

              <div className="flex flex-wrap gap-2 mt-14 pt-8 border-t border-white/10">
                {['React', 'Next.js', 'TypeScript', 'Node.js', 'Prisma', 'Tailwind'].map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-3 py-1.5 rounded-md border border-white/10 bg-white/[0.03] text-gray-400 hover:text-amber-300 hover:border-amber-400/30 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right - Code Editor Visual */}
            <div className="flex justify-center items-center">
              <div className="relative w-full max-w-lg">
                {/* Glow */}
                <div className="absolute inset-0 bg-amber-500/8 rounded-3xl blur-[60px]" />

                {/* Editor frame */}
                <div className="relative rounded-2xl border border-white/10 bg-[#0d0d0d] overflow-hidden shadow-2xl">
                  {/* Title bar */}
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/[0.02]">
                    <div className="w-3 h-3 rounded-full bg-red-400/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
                    <span className="text-[11px] font-mono text-gray-600 ml-3">raihan.tsx</span>
                  </div>

                  {/* Code */}
                  <div className="p-6 font-mono text-[13px] leading-[1.8]">
                    <div><span className="text-purple-400">const</span> <span className="text-amber-300">developer</span> <span className="text-gray-500">=</span> <span className="text-gray-500">{'{'}</span></div>
                    <div className="pl-5"><span className="text-blue-300">name</span><span className="text-gray-500">:</span> <span className="text-emerald-400">&quot;Raihan&quot;</span><span className="text-gray-500">,</span></div>
                    <div className="pl-5"><span className="text-blue-300">role</span><span className="text-gray-500">:</span> <span className="text-emerald-400">&quot;Full-Stack Dev&quot;</span><span className="text-gray-500">,</span></div>
                    <div className="pl-5"><span className="text-blue-300">location</span><span className="text-gray-500">:</span> <span className="text-emerald-400">&quot;Dhaka, BD&quot;</span><span className="text-gray-500">,</span></div>
                    <div className="pl-5"><span className="text-blue-300">stack</span><span className="text-gray-500">:</span> <span className="text-gray-500">[</span></div>
                    <div className="pl-10"><span className="text-emerald-400">&quot;React&quot;</span><span className="text-gray-500">,</span> <span className="text-emerald-400">&quot;Next.js&quot;</span><span className="text-gray-500">,</span></div>
                    <div className="pl-10"><span className="text-emerald-400">&quot;TypeScript&quot;</span><span className="text-gray-500">,</span> <span className="text-emerald-400">&quot;PostgreSQL&quot;</span></div>
                    <div className="pl-5"><span className="text-gray-500">]</span><span className="text-gray-500">,</span></div>
                    <div className="pl-5"><span className="text-blue-300">passion</span><span className="text-gray-500">:</span> <span className="text-amber-400">∞</span></div>
                    <div><span className="text-gray-500">{'}'}</span><span className="text-gray-500">;</span></div>
                    <div className="mt-5"><span className="text-gray-600">// building web apps that</span></div>
                    <div><span className="text-gray-600">// actually work for people</span></div>
                    <div className="mt-4"><span className="text-purple-400">return</span> <span className="text-amber-300">developer</span><span className="text-gray-500">.</span><span className="text-blue-300">build</span><span className="text-gray-500">();</span></div>
                  </div>
                </div>

                {/* Floating accents */}
                <div className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-amber-400/20 border border-amber-400/30" />
                <div className="absolute -bottom-3 -left-3 w-5 h-5 rounded-full bg-orange-400/20 border border-orange-400/30" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] font-mono text-gray-600 uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
      </div>
    </section>
  );
}
