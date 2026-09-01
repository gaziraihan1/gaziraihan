import "dotenv/config";
import { prisma } from "@/lib/prisma";

async function main() {
  console.log("📝 Seeding blog posts...");

  // Ensure tags exist
  const tags = await Promise.all(
    [
      { name: "Next.js", slug: "nextjs", color: "#ffffff" },
      { name: "React", slug: "react", color: "#22d3ee" },
      { name: "TypeScript", slug: "typescript", color: "#38bdf8" },
      { name: "Node.js", slug: "nodejs", color: "#4ade80" },
      { name: "TailwindCSS", slug: "tailwindcss", color: "#38bdf8" },
      { name: "Prisma", slug: "prisma", color: "#a855f7" },
      { name: "PostgreSQL", slug: "postgresql", color: "#60a5fa" },
      { name: "Frontend", slug: "frontend", color: "#60a5fa" },
      { name: "Backend", slug: "backend", color: "#22c55e" },
      { name: "REST API", slug: "rest-api", color: "#94a3b8" },
    ].map((t) =>
      prisma.tag.upsert({
        where: { slug: t.slug },
        update: {},
        create: t,
      })
    )
  );

  const tagMap = Object.fromEntries(tags.map((t) => [t.slug, t.id]));

  const posts = [
    {
      title: "Building a Modern Portfolio with Next.js 15 and React 19",
      slug: "modern-portfolio-nextjs-15",
      excerpt:
        "How I built this portfolio site using Next.js 15 App Router, React 19, Prisma, and Tailwind CSS — with a focus on performance and developer experience.",
      content: `# Building a Modern Portfolio with Next.js 15

When I set out to rebuild my portfolio, I wanted something that felt fast, looked great, and was easy to maintain. Here's how I put it together.

## Why Next.js 15?

The App Router made everything click. Server Components mean less JavaScript sent to the client, and Server Actions handled my form submissions without extra API routes.

\`\`\`typescript
// Server Component — zero client JS
export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({
    where: { status: 'LIVE' },
    orderBy: { createdAt: 'desc' },
  });

  return <ProjectGrid projects={projects} />;
}
\`\`\`

## The Tech Stack

- **Next.js 15** — App Router, Server Components, ISR
- **React 19** — New hooks, better Suspense
- **Prisma** — Type-safe database queries
- **Tailwind CSS 4** — Utility-first styling
- **Framer Motion** — Scroll-triggered animations
- **shadcn/ui** — Accessible component primitives

## Performance Results

After migrating, I saw:
- **Lighthouse score**: 98/100
- **First Contentful Paint**: 0.8s
- **Time to Interactive**: 1.2s
- **Bundle size**: Reduced by 40%

## Key Takeaways

1. Server Components eliminate waterfall requests
2. ISR gives you the best of static and dynamic
3. Prisma's type safety catches bugs at compile time
4. Tailwind CSS 4 is significantly faster to build with

The full source code is available on my GitHub if you want to explore it.`,
      published: true,
      publishedAt: new Date("2025-08-15"),
      thumbnail:
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80",
      tags: { connect: [{ slug: "nextjs" }, { slug: "react" }, { slug: "typescript" }] },
    },
    {
      title: "Why TypeScript Changed How I Write Code",
      slug: "typescript-changed-how-i-write-code",
      excerpt:
        "From 'any' abuse to strict mode — how adopting TypeScript properly made me a better developer and caught bugs before they reached production.",
      content: `# Why TypeScript Changed How I Write Code

I used to think TypeScript was extra overhead. I was wrong.

## The Problem with Untyped JavaScript

Before TypeScript, my code looked like this:

\`\`\`javascript
// What could go wrong?
function getUser(id) {
  return fetch(\`/api/users/\${id}\`).then(res => res.json());
}
\`\`\`

Every function was a guessing game. Was \`id\` a string or number? Did the API return the shape I expected?

## The TypeScript Difference

\`\`\`typescript
interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

async function getUser(id: string): Promise<User> {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) throw new Error('User not found');
  return res.json();
}
\`\`\`

Now the function tells you exactly what it expects and what it returns.

## Real Bugs Caught

TypeScript has caught issues like:
- Passing \`null\` to a function that expects \`string\`
- Accessing properties that don't exist on an API response
- Forgetting to handle error states
- Mismatched function signatures across files

## My Rules for TypeScript

1. **No \`any\`** — use \`unknown\` and narrow with type guards
2. **Strict mode always** — \`"strict": true\` in tsconfig
3. **Interface API responses** — don't trust the server
4. **Use discriminated unions** — for state management
5. **Leverage \`infer\`** — for advanced type extraction

TypeScript isn't just a type system — it's documentation that never goes stale.`,
      published: true,
      publishedAt: new Date("2025-07-22"),
      thumbnail:
        "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80",
      tags: { connect: [{ slug: "typescript" }, { slug: "frontend" }] },
    },
    {
      title: "Server Actions: The Future of Full-Stack Next.js",
      slug: "server-actions-fullstack-nextjs",
      excerpt:
        "Server Actions eliminate the need for most API routes. Here's how to use them effectively and when you should still reach for traditional endpoints.",
      content: `# Server Actions: The Future of Full-Stack Next.js

Server Actions in Next.js changed how I think about form handling and data mutations.

## Before Server Actions

Every form needed:
1. A client component with \`useState\` and \`fetch\`
2. An API route to handle the request
3. Cache invalidation logic
4. Error handling on both sides

That's a lot of boilerplate.

## With Server Actions

\`\`\`typescript
'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function createProject(formData: FormData) {
  const title = formData.get('title') as string;
  
  await prisma.project.create({
    data: { title, slug: slugify(title) },
  });

  revalidatePath('/projects');
}
\`\`\`

And in your component:

\`\`\`tsx
<form action={createProject}>
  <input name="title" />
  <button type="submit">Create</button>
</form>
\`\`\`

That's it. No \`useState\`, no \`fetch\`, no API route.

## When to Use API Routes Instead

Server Actions aren't always the answer. Use API routes when:
- You need webhooks or external integrations
- The endpoint is consumed by non-React clients
- You need complex request/response headers
- You're building a public API

## Best Practices

1. **Validate with Zod** — always validate input server-side
2. **Use \`revalidatePath\`** — keep the UI in sync
3. **Handle errors gracefully** — return meaningful messages
4. **Keep actions in dedicated files** — not inline in components
5. **Test with server-side tools** — not browser DevTools

Server Actions are the biggest DX improvement in Next.js since App Router itself.`,
      published: true,
      publishedAt: new Date("2025-06-10"),
      thumbnail:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
      tags: {
        connect: [{ slug: "nextjs" }, { slug: "react" }, { slug: "backend" }],
      },
    },
  ];

  for (const post of posts) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {},
      create: post,
    });
    console.log(`  ✅ Created: ${post.title}`);
  }

  console.log("📝 Blog posts seeded!");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
