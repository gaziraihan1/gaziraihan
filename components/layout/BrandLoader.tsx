'use client';

import { useState } from 'react';
import Image from 'next/image';

export function BrandLoader() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative flex items-center justify-center">
        <span className="loader-ring absolute inset-0 rounded-full" aria-hidden="true" />
        <div className="loader-float relative h-16 w-16 overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10">
          {imgFailed ? (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-amber-400 to-orange-500 font-display text-3xl font-bold text-[#100e0b]">
              R
            </div>
          ) : (
            <Image
              src="/raihan-logo.png"
              alt="Raihan Gazi logo"
              width={64}
              height={64}
              className="h-full w-full object-cover"
              priority
              onError={() => setImgFailed(true)}
            />
          )}
        </div>
      </div>
      <div className="text-center">
        <p className="font-display text-lg tracking-wide text-white/90">Raihan Gazi</p>
        <p className="mt-1 text-xs text-white/40">Full-Stack Developer</p>
      </div>
      <div className="relative h-1 w-44 overflow-hidden rounded-full bg-white/10">
        <div className="loader-bar-fill absolute inset-y-0 w-2/5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500" />
      </div>
    </div>
  );
}