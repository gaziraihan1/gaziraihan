'use client';

import { useCallback, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface ProjectVisualProps {
  href: string;
  src: string;
  alt: string;
}

/**
 * Screenshot visual that hugs the image's true height.
 *
 * The card's giant index number is anchored to this wrapper's bottom
 * edge, so the wrapper must end exactly where the image ends. A fixed
 * aspect-video box letterboxes any screenshot whose aspect ratio is
 * not 16:9 (object-contain never crops), leaving a black band between
 * the image bottom and the wrapper bottom — and the number then overlaps
 * a different amount on every card (one straddles the image edge, one
 * only touches a divider, one floats below a black band). Measuring the
 * image's natural dimensions once it loads and setting the wrapper's
 * aspect-ratio to match removes the letterbox entirely: the wrapper
 * bottom IS the image bottom, so the number straddles that edge
 * identically on every card. Before the image loads the wrapper falls
 * back to aspect-video.
 */
export function ProjectVisual({ href, src, alt }: ProjectVisualProps) {
  const [ratio, setRatio] = useState<number | null>(null);

  // Runs both from onLoadingComplete and from the ref (cached images
  // may already be complete on mount, before any load event fires).
  const measure = useCallback((img: HTMLImageElement | null) => {
    if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
      setRatio(img.naturalWidth / img.naturalHeight);
    }
  }, []);

  return (
    <Link href={href} className="block">
      <div
        className={`relative overflow-hidden border-b border-line bg-[#0c0d0c] ${ratio ? '' : 'aspect-video'}`}
        style={ratio ? { aspectRatio: String(ratio) } : undefined}
      >
        <Image
          src={src}
          alt={alt}
          fill
          loading="lazy"
          className="object-contain"
          sizes="(max-width: 1024px) 100vw, 1216px"
          onLoadingComplete={measure}
          ref={measure}
        />
      </div>
    </Link>
  );
}
