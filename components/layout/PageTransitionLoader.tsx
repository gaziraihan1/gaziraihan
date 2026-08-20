'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { BrandLoader } from './BrandLoader';

export function PageTransitionLoader() {
  const pathname = usePathname();

  // Keying by pathname remounts the overlay on every navigation so the
  // fade-out animation replays each time the route changes.
  return <TransitionOverlay key={pathname} />;
}

function TransitionOverlay() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Force removal after animation completes to prevent hanging
    const timer = setTimeout(() => {
      setDone(true);
    }, 700); // Match animation duration

    return () => clearTimeout(timer);
  }, []);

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