# UI Improvements & De-AI-ification Guide

> Read this before touching the code. It lists every real problem I found in the
> current codebase (with exact file:line), why it makes the site look AI-generated,
> and what to change. Work through it in priority order at the bottom.

---

## 0. One thing to know first (so you don't "fix" the wrong thing)

The previous `UI_IMPROVEMENTS.md` said `bg-linear-to-*` was broken and to replace
it with `bg-gradient-to-*`. **That advice is wrong for this project.**

This app uses **Tailwind CSS v4** (`package.json` → `"tailwindcss": "^4"`). In v4
the class is `bg-linear-to-r` / `bg-linear-to-t` / `bg-linear-to-br` — that is the
**correct, current syntax**. `bg-gradient-to-*` is the old v3 name.

→ Do **not** go changing all the gradients. They work. Focus on the real issues below.

---

## 1. CRITICAL — actual bugs & broken things

### 1.1 Stray garbage text in CSS (will break styling)
`app/globals.css:34`
```css
body {
  background-color: hsl(var(--background));
  color: hsl(var(--foreground));
}uuuu        ← THIS IS LITERALLY IN THE FILE
```
Remove the `uuuu`. This kind of leftover is both a crash risk and a huge "this was
AI-generated and not reviewed" tell.

### 1.2 Broken assets → 404s
- `/resume.pdf` is linked in `components/features/home/HeroCard.tsx:89` and
  `components/features/about/ResumeDownload.tsx:35`, but **no `public/resume.pdf`
  exists** (public/ only has svg files + `portfolio-image-for-gaziraihan.png`).
  → Upload a real resume, or remove the links.
- `/og-image.png` is referenced in `app/layout.tsx:34` and `:45`, but **does not
  exist** in `public/`. Social-media previews will show a broken image.
  → Add a real 1200×630 OG image (a screenshot of your site is fine).

### 1.3 Contact page shows a fake address
`components/features/contact/ContactInfo.tsx:16-17`
```ts
value: 'hello@yourportfolio.com',
href: 'mailto:hello@yourportfolio.com',
```
and `:24-25` → `Location: 'San Francisco, CA'`.
This is pure template filler. Someone will email a dead address. Use your real
email (same as everywhere else) and real location.

### 1.4 Email is different on every page (pick ONE)
- Home contact card: `gazyraihan3@gmail.com` (`components/features/home/ContactCard.tsx:30,34`)
- About page: `gaziraihan505@gmail.com` (`components/features/about/AboutHero.tsx:84`)
- Contact page: `hello@yourportfolio.com` (`components/features/contact/ContactInfo.tsx:16`)
- Config: `gazyraihan3@gmail.com` (`config/site.ts:11`)

→ Pick your real email, put it in `config/site.ts`, and use `siteConfig.links.email`
everywhere. Never hardcode it in components.

### 1.5 Placeholder URLs in SEO/metadata
- `app/layout.tsx:26,31,32` → `authors.url: "https://yourportfolio.com"`,
  `openGraph.url: "https://yourportfolio.com"`, `siteName: "Your Name Portfolio"`
- `config/site.ts:6` → `ogImage: "https://yourportfolio.com/og-image.png"`

→ Replace with `https://gaziraihan.vercel.app` (or your real domain) and a real OG
image URL. Your `metadataBase` is already set correctly at `layout.tsx:19`.

### 1.6 Newsletter form does nothing
`app/(public)/blog/page.tsx:204-227` — the "Subscribe to My Newsletter" form has no
action, no handler, no API call. Submitting just reloads the page.
→ Either wire it to a `/api/subscribe` route (a `Subscriber` model already exists in
Prisma) or remove the form. A dead form is worse than none.

### 1.7 Image props contradict each other
- `components/features/projects/ProjectDetail.tsx:82-86` — `<Image>` has `priority`,
  `loading='lazy'`, and `fetchPriority='high'` at the same time. `priority` already
  means eager + high priority, so `loading='lazy'` is contradictory and Next.js
  warns/ignores it. Keep `priority`, drop the other two.
- `components/features/blog/BlogPost.tsx:82-86` — `width={200} height={200}` inside a
  full-width `aspect-video` box; use `fill` + `object-cover` like the project cards.
- You also use `fetchPriority='high'` (camelCase) in `AboutHero.tsx:25`, `ProjectCard.tsx:42`,
  `BlogCard.tsx:62`, `ProjectDetail.tsx:86`. React 19 expects lowercase `fetchpriority`
  and logs a warning for camelCase. Switch to `fetchpriority`.

### 1.8 Command palette (Cmd+K) is half-built
`components/animations/CommandMenu.tsx`
- The 4 command rows have **no click handlers** — they do nothing.
- It shows an "ESC" keycap but **never listens for the Escape key**, so ESC doesn't close it.
- The search input doesn't filter anything.

→ Build it properly (wire items to `router.push`, add Escape, filter list) or delete
it. A broken ⌘K menu is a strong "unfinished template" signal.

---

## 2. What makes it look AI-generated (design)

### 2.1 The indigo → cyan → purple gradient is the #1 AI giveaway
This exact trio is used everywhere: hero headline text (`HeroCard.tsx:59`), all bento
cards (`BentoCard.tsx:16-19`), skill bars (`SkillsVisualization.tsx:95`), reading
progress bars, the newsletter panel (`blog/page.tsx:206`), the resume banner
(`ResumeDownload.tsx:15`), links, buttons, and even `::selection` (`globals.css:54`).

It's the default color scheme of every AI portfolio generator.

**Fix — pick a real palette:**
1. Choose **one** accent color that means something to you (a brand color, or your
   favorite). Keep the site mostly monochrome (white/gray on near-black) and use the
   accent sparingly: primary buttons, links, one hero word.
2. Delete the purple/cyan. Keep at most 2 hues in the whole app.
3. Update these files: `BentoCard.tsx`, `HeroCard.tsx`, `button.tsx`, `badge.tsx`,
   `globals.css` (selection + prose links), `SkillsVisualization.tsx`, `ReadingProgress.tsx`,
   `ResumeDownload.tsx`, `AboutHero.tsx`, `ExperienceTimeline.tsx`, `TechStatCard.tsx`.
4. Consider a warmer accent (orange/amber/emerald) — anything is more distinctive
   than indigo+cyan+purple.

### 2.2 Default font pairing (Inter + JetBrains Mono)
`app/layout.tsx:8-16` — this is the default combo in every AI template.

**Fix:** add a display font for headings only.
```ts
// app/layout.tsx
import { Space_Grotesk } from 'next/font/google';
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
```
```css
/* app/globals.css */
h1, h2, h3, h4 { font-family: var(--font-display); }
```
Candidates: Space Grotesk, Sora, Fraunces, DM Serif Display. Keep Inter for body text.

### 2.3 Generic AI copy — rewrite in your voice
Phrases that are instant tells (search them and replace):
- "Building **Scalable** Web Experiences" (`HeroCard.tsx:58-63`)
- "bridging the gap between complex backend architecture and pixel-perfect frontend
  design" (`HeroCard.tsx:69-70`, also AboutHero `:61-65`)
- "Let's Work Together" (contact page) / "Let's Talk" (header + ContactCard)
- "View My Work", "View Case Study", "Read Article"
- "I believe great software is built at the intersection of technical excellence and
  thoughtful design..." (`AboutBio.tsx:17-22`) — the most generic quote possible
- "The Engineer / The Designer / The Problem Solver" cards (`AboutBio.tsx:37-76`)
- "Get notified when I publish new articles. No spam, unsubscribe anytime." (`blog/page.tsx:211`)
- "Built with Next.js, TypeScript, Tailwind CSS & Prisma" (`Footer.tsx:81`)

**How to fix:** Say what you actually do. Add specifics (stack, problems you solved,
industries). Write it like a person texting a friend, not a marketing page. Remove
buzzwords: *scalable, seamless, robust, cutting-edge, pixel-perfect, bridge the gap,
passionate about*.

### 2.4 Fabricated / inconsistent stats
- Hero: `1+ Years`, `7+ Projects`, `2+ Happy Clients` (`HeroCard.tsx:102-112`)
- About hero badge: `1+ Years Experience` (`AboutHero.tsx:39-41`)
- Resume banner: `1+ / 7+ / 0 Happy Clients` (`ResumeDownload.tsx:49-62`)
- Uses hero: `50+ / 15+ / 10+` (`UsesHero.tsx:33-44`)

The numbers disagree with each other (2+ vs 0 clients) and feel invented.

**Fix:** use real, current numbers — or remove the stat rows entirely. One set of
honest stats beats three padded ones.

### 2.5 Fake education & certifications
`components/features/about/EducationSection.tsx:8-21` — hardcoded "Bachelor of Science
in Computer Science / University of Technology / 2018–2022" and "AWS Certified
Developer", "Google UX Design", "Meta Frontend". If any of these aren't real, this is
the single most damaging thing on the site — it's fake and it's obvious.

**Fix:** replace with your real education/certs, or delete the section. This component
is hardcoded and doesn't even read from the `Education`/`Certification` models that
exist in Prisma (`generated/prisma/models/Education.ts`, `Certification.ts`) — wire it
to those if you want it editable.

### 2.6 Custom cursor + floating gradient blobs + ⌘K = the "AI portfolio" trifecta
`components/animations/GlobalEffects.tsx` renders a glowing dot cursor that trails a
big indigo blur (`GlowCursor`), animated blurred gradient orbs (`AnimatedBackground`),
plus `CommandMenu`. Every AI-generated portfolio has these three. They also cost
performance (heavy blur + a `mousemove` listener re-rendering on every pixel move).

**Fix (pick one):**
1. **Delete all three** — cleanest, most human result.
2. Or keep **at most one** and tone it way down (smaller blur, no 20s looping orbs).

Also note `GlobalEffects.tsx:24` loads noise from an **external** service
(`https://grainy-gradients.vercel.app/noise.svg`) — that's a fragile third-party
dependency for the background. Inline the SVG data-URI instead if you keep it.

### 2.7 One flat card recipe used everywhere
Home bento cards, project cards, blog cards, about cards are all `bg-white/5 border
border-white/10 rounded-xl/2xl` on `#0a0a0a`. There's no hierarchy — the whole site is
the same surface. AI templates do exactly this.

**Fix:**
- Give the hero real presence (bigger type, no box around it).
- Vary card sizes: make one project span 2 columns, another be tall, etc.
- Add white-space — sections all start at `py-20` with no visual rhythm.
- Break the perfect bento grid on the homepage (`app/page.tsx:183`) — it's a uniform
  4-col grid where every cell is the same shape.

### 2.8 "Available" indicators are everywhere (keep one)
Pulsing green dot + "Available for new opportunities" (`HeroCard.tsx:46-51`),
"Available for freelance" (`ContactCard.tsx:47-51`), "Available for Work"
(`ContactInfo.tsx:130-141`). Three redundant availability banners on one homepage.

**Fix:** keep it in one place only (hero is fine). Remove the other two.

### 2.9 Hardcoded dark color instead of design tokens
`#0a0a0a` is hardcoded in `layout.tsx:61`, `Header.tsx:32,86`, `Footer.tsx:10`,
`ProjectDetail.tsx:20`, `CommandMenu.tsx:44`, `ExperienceTimeline.tsx:53`, and more —
while `globals.css` defines `--background`, `--border`, etc. that are never used.

**Fix:** use `bg-background`, `bg-card`, `border-border` etc. so one change in
`globals.css` themes the whole site. (This also makes a future light-mode possible.)

### 2.10 Debug junk left in the code (very "unfinished")
- `components/performance/HomeMetrics.tsx` and `PageLoadTracker.tsx` only `console.log`
  performance data. They render `<div/>`s and do nothing useful. Delete them
  (and their import in `layout.tsx:5,64`).
- Server pages are full of `console.log('🔍 ...')` / `console.log('✅ ...')` /
  `console.log('🎨 ...')` — fine for dev, remove or silence before shipping
  (`app/page.tsx`, `app/(public)/about/page.tsx`, `projects`, `blog`, etc.).
- `components/features/home/FeaturedProjectCard.tsx:128` — `import { Code2 } from
  'lucide-react'` at the bottom of the file, after the component. Move it to the top.
- `components/features/blog/BlogCard.tsx:70-90` — double-nested `<div className="flex
  flex-wrap gap-1.5 mb-3">`. Delete the outer/inner duplicate.

---

## 3. Consistency issues

- **Section headers** repeat the exact same pattern (icon in a tinted rounded box +
  `text-3xl font-bold` title + gray subtitle) across About/Uses/Blog/Projects. If you
  keep them, extract one `SectionHeading` component; if you want variety, vary them
  deliberately.
- **"View full stack" / "View full timeline →" / "View All →"** — three different
  link styles/arrow glyphs (`→` vs lucide icon) for the same "see more" idea
  (`TechStatCard.tsx:95-97`, `ExperienedCard.tsx:80-81`, `BlogPreviewCard.tsx:41`).
  Standardize.
- Buttons: some use `aria-label` on icon-only links, some don't
  (`FeaturedProjectCard.tsx:97-116` icon links have no labels). Add them.
- Email inconsistency — see 1.4.

---

## 4. Accessibility

- Add `@media (prefers-reduced-motion: reduce)` to kill the ping dots, `animate-float`,
  glow cursor, and framer-motion transforms for users who request it.
- `CommandMenu` — ESC doesn't close (see 1.8); dialog needs focus trap + `role`.
- Mobile menu (`Header.tsx`) — no Escape-to-close, no focus management.
- The pulsing "available" dots use `animate-ping` with no `motion-reduce:animate-none`.
- `AboutHero.tsx:22` — `alt="Your Name"` is a placeholder; use your real name/alt.

---

## 5. Performance (user-visible)

- `AnimatedBackground` uses huge `blur-[80px]`/`blur-[120px]` layers plus an external
  noise SVG; expensive on low-end phones. Remove or replace with a static
  `background` gradient.
- `GlowCursor` re-renders on every `mousemove` and paints a 256px blurred layer every
  frame. This is the #1 frame-rate killer on the site.
- The homepage loads 8 separate client components with framer-motion + their own
  staggered animations; on every section you get `initial={{opacity:0,y:20}}`.
  Trim the number of animated elements so content doesn't re-trigger constantly.

---

## 6. Suggested implementation order

**Phase A — Bugs (do first, ~1–2 hrs)**
1. `globals.css:34` remove `uuuu`
2. ContactInfo real email + location; unify email via `siteConfig` (1.3, 1.4)
3. Fix metadata placeholders (1.5)
4. Fix image props (1.7)
5. Fix/remove Newsletter form (1.6)
6. Fix/remove Cmd+K menu (1.8)
7. Add `public/resume.pdf` + `public/og-image.png` or remove the links (1.2)

**Phase B — De-AI the content (~2–4 hrs)**
8. Rewrite all copy listed in 2.3
9. Real (or removed) stats (2.4)
10. Real education/certs or delete section (2.5)
11. Real photo + alt text + fix name on about page
12. Remove duplicate "available" badges (2.8)

**Phase C — De-AI the design (~4–6 hrs)**
13. New color palette, kill indigo/cyan/purple (2.1)
14. Add a display heading font (2.2)
15. Remove GlowCursor/AnimatedBackground (or keep only one, toned down) (2.6)
16. Break the uniform bento grid + card recipe (2.7)
17. Replace hardcoded `#0a0a0a` with tokens (2.9)

**Phase D — Polish (~2 hrs)**
18. Delete `HomeMetrics`/`PageLoadTracker` + strip `console.log` spam (2.10)
19. Add `prefers-reduced-motion` handling (4)
20. Move `Code2` import, dedupe `BlogCard` div (2.10)
21. Standardize "see more" links (3)
22. Check the site on a real phone + with Lighthouse; iterate

---

## 7. Test checklist after changes

- [ ] No `yourportfolio.com`, `Your Name`, or `hello@` anywhere in `app/`, `components/`, `config/`
- [ ] Only one email address on the whole site
- [ ] `npm run build` passes with no warnings
- [ ] No 404s for `/resume.pdf`, `/og-image.png`
- [ ] Reduced motion works (`prefers-reduced-motion`)
- [ ] Lighthouse accessibility ≥ 95
- [ ] Ask yourself: would I know this was made by a person with opinions?
