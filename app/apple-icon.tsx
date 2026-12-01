import { ImageResponse } from 'next/og';
import { MarkIcon } from '@/lib/og';

/** Apple touch icon — the Interlocked RG mark on charcoal. */
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(<MarkIcon />, { ...size });
}
