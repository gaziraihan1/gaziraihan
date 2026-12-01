import { ImageResponse } from 'next/og';
import { OgImage, OG_SIZE, loadOgFonts } from '@/lib/og';

/**
 * Serves the social preview image at /og-image.png — the URL every
 * page's metadata already points to (siteConfig.ogImage). Generated
 * from the site's own design system in lib/og.tsx and prerendered
 * at build time.
 */
export const dynamic = 'force-static';

export async function GET() {
  const fonts = await loadOgFonts();
  return new ImageResponse(<OgImage />, { ...OG_SIZE, fonts });
}
