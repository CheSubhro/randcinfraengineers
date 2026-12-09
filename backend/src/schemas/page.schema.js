import { z } from "zod";

const slugSchema = z
    .string()
    .trim()
    .min(1, "Slug is required.")
    .max(180, "Slug cannot exceed 180 characters.")
    .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Slug can contain lowercase letters, numbers and hyphens only."
    );

const contentSchema = z
    .object({
        type: z.literal("doc"),
        content: z.array(z.record(z.string(), z.unknown())).optional(),
    })
    .passthrough();

export const createPageSchema = z.object({
    title: z
        .string()
        .trim()
        .min(3, "Title must be at least 3 characters.")
        .max(150, "Title cannot exceed 150 characters."),

    slug: slugSchema.optional(),

    excerpt: z
        .string()
        .trim()
        .max(300, "Excerpt cannot exceed 300 characters.")
        .optional(),

    content: contentSchema.optional(),

    featuredImage: z.string().url().nullable().optional(),

    imagePublicId: z.string().trim().nullable().optional(),

    status: z.enum(["draft", "published"]).optional(),

    metaTitle: z
        .string()
        .trim()
        .max(60, "Meta title cannot exceed 60 characters.")
        .optional(),

    metaDescription: z
        .string()
        .trim()
        .max(160, "Meta description cannot exceed 160 characters.")
        .optional(),
});

export const updatePageSchema = createPageSchema.partial();
