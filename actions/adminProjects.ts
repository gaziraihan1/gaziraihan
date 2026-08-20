"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z, ZodError } from "zod";
import { cache } from "@/lib/cache";
import { auth } from "@/lib/auth";

export type CreateProjectInput = {
  title: string;
  slug: string;
  summary: string;
  description: string;
  thumbnail: string;
  images?: string[];
  demoUrl?: string | null;
  repoUrl?: string | null;
  featured: boolean;
  status: "LIVE" | "ARCHIVED" | "IN_PROGRESS";
  tags: string[];
  metrics?: Array<{ label: string; value: string }>;
  startDate?: string | null;
  endDate?: string | null;
  isCurrent?: boolean;
};

const projectSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(200, "Title must be less than 200 characters"),
  slug: z
    .string()
    .min(3, "Slug must be at least 3 characters")
    .max(200, "Slug must be less than 200 characters"),
  summary: z
    .string()
    .min(20, "Summary must be at least 20 characters")
    .max(500, "Summary must be less than 500 characters"),
  description: z
    .string()
    .min(100, "Description must be at least 100 characters"),
  thumbnail: z.string().url("Thumbnail must be a valid URL"),
  images: z.array(z.string().url("Each image must be a valid URL")).optional(),
  demoUrl: z
    .string()
    .url("Demo URL must be a valid URL")
    .optional()
    .or(z.literal("")),
  repoUrl: z
    .string()
    .url("Repo URL must be a valid URL")
    .optional()
    .or(z.literal("")),
  featured: z.boolean(),

  status: z.enum(["LIVE", "ARCHIVED", "IN_PROGRESS"], {
    message: "Status must be LIVE, ARCHIVED, or IN_PROGRESS",
  }),

  tags: z.array(z.string().min(1, "Tag cannot be empty")),
  metrics: z
    .array(
      z.object({
        label: z.string().min(1, "Metric label cannot be empty"),
        value: z.string().min(1, "Metric value cannot be empty"),
      }),
    )
    .optional(),
  startDate: z
    .string()
    .optional()
    .nullable()
    .refine((val) => !val || !isNaN(new Date(val).getTime()), {
      message: "Invalid start date format",
    })
    .transform((val) => (val ? new Date(val) : null)),
  endDate: z
    .string()
    .optional()
    .nullable()
    .refine((val) => !val || !isNaN(new Date(val).getTime()), {
      message: "Invalid end date format",
    })
    .transform((val) => (val ? new Date(val) : null)),
  isCurrent: z.boolean().optional().default(false),
});

export async function invalidateHomeCache() {

  cache.delete("home:skills");
  cache.delete("home:projects");
  cache.delete("home:experience");
  cache.delete("home:blog");

  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/blog");

}

const CACHE_KEYS = {
  FILTERS: "projects:filters",
  POSTS: (params: { page: number; search?: string; tag?: string }) =>
    `projects:page=${params.page}:search=${params.search || ""}:tag=${params.tag || ""}`,
} as const;

async function invalidateProjectsCache(projectSlug?: string) {

  cache.delete(CACHE_KEYS.FILTERS);

  revalidatePath("/admin/projects");
  revalidatePath("/projects");
  revalidatePath("/");

  if (projectSlug) {
    revalidatePath(`/projects/${projectSlug}`);
  }

}

function formatZodError(error: ZodError): string {
  return error.issues
    .map((issue) => {
      const path = issue.path.length > 0 ? issue.path.join(".") : "field";
      return `${path}: ${issue.message}`;
    })
    .join(", ");
}

export async function createProject(rawData: CreateProjectInput) {
  const session = await auth();

  if (!session || session.user?.role !== "ADMIN") {
    console.warn("Unauthorized project creation attempt");
    return { success: false, error: "Unauthorized" };
  }

  const startTime = Date.now();

  try {
    const data = projectSchema.parse(rawData);

    const project = await prisma.project.create({
      data: {
        title: data.title,
        slug: data.slug,
        summary: data.summary,
        description: data.description,
        thumbnail: data.thumbnail,
        images: data.images || [],
        demoUrl: data.demoUrl || null,
        repoUrl: data.repoUrl || null,
        featured: data.featured,
        status: data.status,
        startDate: data.startDate,
        endDate: data.isCurrent ? null : data.endDate,
        isCurrent: data.isCurrent ?? false,
        tags: {
          connect: data.tags.map((slug) => ({ slug })),
        },
        metrics: {
          create:
            data.metrics?.map((metric) => ({
              label: metric.label,
              value: metric.value,
            })) || [],
        },
      },
    });


    await invalidateProjectsCache(project.slug);
    await invalidateHomeCache();

    return { success: true, project };
  } catch (error) {
    const errorTime = Date.now() - startTime;
    console.error(`Error creating project after ${errorTime}ms:`, error);

    if (error instanceof ZodError) {
      return { success: false, error: formatZodError(error) };
    }

    return { success: false, error: "Failed to create project" };
  }
}

export async function updateProject(id: string, rawData: CreateProjectInput) {
  const session = await auth();

  if (!session || session.user?.role !== "ADMIN") {
    console.warn("Unauthorized project update attempt");
    return { success: false, error: "Unauthorized" };
  }

  const startTime = Date.now();

  try {
    const data = projectSchema.parse(rawData);

    const currentProject = await prisma.project.findUnique({
      where: { id },
      select: { slug: true },
    });

    const project = await prisma.project.update({
      where: { id },
      data: {
        title: data.title,
        slug: data.slug,
        summary: data.summary,
        description: data.description,
        thumbnail: data.thumbnail,
        images: data.images || [],
        demoUrl: data.demoUrl || null,
        repoUrl: data.repoUrl || null,
        featured: data.featured,
        status: data.status,
        startDate: data.startDate,
        endDate: data.isCurrent ? null : data.endDate,
        isCurrent: data.isCurrent ?? false,
        tags: {
          set: data.tags.map((slug) => ({ slug })),
        },
        metrics: {
          deleteMany: {},
          create:
            data.metrics?.map((metric) => ({
              label: metric.label,
              value: metric.value,
            })) || [],
        },
      },
    });


    await invalidateProjectsCache(currentProject?.slug);
    await invalidateProjectsCache(project.slug);
    await invalidateHomeCache();

    return { success: true, project };
  } catch (error) {
    const errorTime = Date.now() - startTime;
    console.error(
      `Error updating project ${id} after ${errorTime}ms:`,
      error,
    );

    if (error instanceof ZodError) {
      return { success: false, error: formatZodError(error) };
    }

    return { success: false, error: "Failed to update project" };
  }
}

export async function deleteProject(id: string) {
  const session = await auth();

  if (!session || session.user?.role !== "ADMIN") {
    console.warn("Unauthorized project deletion attempt");
    return { success: false, error: "Unauthorized" };
  }

  const startTime = Date.now();

  try {
    const project = await prisma.project.findUnique({
      where: { id },
      select: { slug: true },
    });

    if (!project) {
      console.warn(`Project ${id} not found for deletion`);
      return { success: false, error: "Project not found" };
    }

    await prisma.project.delete({
      where: { id },
    });


    await invalidateProjectsCache(project.slug);
    await invalidateHomeCache();

    return { success: true };
  } catch (error) {
    const errorTime = Date.now() - startTime;
    console.error(
      `Error deleting project ${id} after ${errorTime}ms:`,
      error,
    );
    return { success: false, error: "Failed to delete project" };
  }
}

export async function toggleProjectStatus(id: string) {
  const session = await auth();

  if (!session || session.user?.role !== "ADMIN") {
    console.warn("Unauthorized status toggle attempt");
    return { success: false, error: "Unauthorized" };
  }

  const startTime = Date.now();

  try {
    const project = await prisma.project.findUnique({
      where: { id },
      select: { status: true, slug: true },
    });

    if (!project) {
      console.warn(`Project ${id} not found for status toggle`);
      return { success: false, error: "Project not found" };
    }

    const newStatus = project.status === "LIVE" ? "ARCHIVED" : "LIVE";

    await prisma.project.update({
      where: { id },
      data: { status: newStatus },
    });


    await invalidateProjectsCache(project.slug);
    await invalidateHomeCache();

    return { success: true, status: newStatus };
  } catch (error) {
    const errorTime = Date.now() - startTime;
    console.error(
      `Error toggling status for ${id} after ${errorTime}ms:`,
      error,
    );
    return { success: false, error: "Failed to toggle status" };
  }
}

export async function bulkUpdateProjectsStatus(
  ids: string[],
  status: "LIVE" | "ARCHIVED",
) {
  const session = await auth();

  if (!session || session.user?.role !== "ADMIN") {
    console.warn("Unauthorized bulk update attempt");
    return { success: false, error: "Unauthorized" };
  }

  const startTime = Date.now();

  try {
    const projects = await prisma.project.findMany({
      where: { id: { in: ids } },
      select: { slug: true },
    });

    const result = await prisma.project.updateMany({
      where: { id: { in: ids } },
      data: { status },
    });

    for (const project of projects) {
      if (project.slug) {
        await invalidateProjectsCache(project.slug);
      }
    }
    await invalidateHomeCache();


    return { success: true, updatedCount: result.count };
  } catch (error) {
    const errorTime = Date.now() - startTime;
    console.error(`Error in bulk update after ${errorTime}ms:`, error);
    return { success: false, error: "Failed to bulk update projects" };
  }
}

export async function manualInvalidateProjectsCache(
  secret: string,
  projectSlug?: string,
) {
  if (secret !== process.env.REVALIDATE_SECRET) {
    console.warn("Invalid secret for manual cache invalidation");
    return { success: false, error: "Unauthorized" };
  }

  await invalidateProjectsCache(projectSlug);

  return { success: true };
}
