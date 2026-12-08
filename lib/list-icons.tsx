import type { ComponentType } from 'react';
import {
  BookOpen,
  Camera,
  Code2,
  Gamepad2,
  HeartHandshake,
  KeyRound,
  Plane,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import {
  SiCss,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiPostgresql,
  SiPrisma,
  SiRailway,
  SiReact,
  SiRedis,
  SiRender,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si';

/**
 * Brand/generic icon for a list item, resolved from its display name.
 * Names are normalised (lowercased, non-alphanumerics stripped) so
 * "Next.js", "Next Auth", "TOTP two-factor authentication" etc. all
 * resolve without the database needing an icon field (the seed has
 * no skill icon values). Anything unrecognised gets Code2 — no item
 * is ever left without an icon.
 */
export type ListIcon = ComponentType<{ className?: string }>;

const byName: Record<string, ListIcon> = {
  css: SiCss,
  tailwindcss: SiTailwindcss,
  react: SiReact,
  nextjs: SiNextdotjs,
  expressjs: SiExpress,
  express: SiExpress,
  nodejs: SiNodedotjs,
  node: SiNodedotjs,
  prismaorm: SiPrisma,
  prisma: SiPrisma,
  mongodb: SiMongodb,
  mongo: SiMongodb,
  postgresql: SiPostgresql,
  postgres: SiPostgresql,
  netlify: SiNetlify,
  render: SiRender,
  railway: SiRailway,
  vercel: SiVercel,
  firebase: SiFirebase,
  nextauth: KeyRound,
  jwt: SiJsonwebtokens,
  rs256dualtokenjwt: SiJsonwebtokens,
  refreshtokenrotation: RefreshCw,
  redisbackedsessions: SiRedis,
  redis: SiRedis,
  totptwofactorauthentication: ShieldCheck,
  gaming: Gamepad2,
  reading: BookOpen,
  photography: Camera,
  travel: Plane,
  opensource: HeartHandshake,
  typescript: SiTypescript,
  javascript: SiJavascript,
  html: SiHtml5,
  html5: SiHtml5,
  git: SiGit,
  github: SiGithub,
  docker: SiDocker,
  npm: SiNpm,
};

export function iconForName(name: string): ListIcon {
  const key = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  const exact = byName[key];
  if (exact) return exact;
  if (key.includes('jwt')) return SiJsonwebtokens;
  if (key.includes('redis')) return SiRedis;
  if (key.includes('auth')) return KeyRound;
  if (key.includes('mongo')) return SiMongodb;
  if (key.includes('postgres')) return SiPostgresql;
  return Code2;
}
