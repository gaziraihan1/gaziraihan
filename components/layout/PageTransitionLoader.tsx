'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { BrandLoader } from './BrandLoader';
import { useMobile } from '@/hooks/useMobile';

export function PageTransitionLoader() {
  const pathname = usePathname();
  const isMobile = useMobile();

  // Skip page transition loader on mobile for better performance
  if (isMobile) return null;

  // Keying by pathname remounts the overlay on every navigation so the
  // fade-out animation replays each time the route changes.
  return <TransitionOverlay key={pathname} />;
}

function TransitionOverlay() {
  const [done, setDone] = useState(false);

  if (done) return null;

  return (
    <div
      className="loader-overlay"
      aria-hidden="true"
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) setDone(true);
      }}
    >
      <BrandLoader />
    </div>
  );
}