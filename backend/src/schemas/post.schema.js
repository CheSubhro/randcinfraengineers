import { z } from "zod";

const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid ID");

const contentSchema = z
    .record(z.string(), z.unknown())
    .refine(
        (value) => value.type === "doc",
        "Content must be a valid Tiptap document"
    );

const slugSchema = z
    .string()
    .trim()
    .min(1)
    .max(200)
    .regex(
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        "Slug can contain lowercase letters, numbers and hyphens only"
    );

const tagsSchema = z
    .array(z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid tag ID"))
    .max(10, "A post can have a maximum of 10 tags")
    .default([])
    .refine(
        (tags) => new Set(tags).size === tags.length,
        "Duplicate tags are not allowed"
    );

const categoriesSchema = z
    .array(objectIdSchema)
    .min(1, "Select at least one category")
    .max(20)
    .refine(
        (categories) => new Set(categories).size === categories.length,
        "Duplicate categories are not allowed"
    );

const basePostSchema = {
    title: z.string().trim().min(3).max(180),
    slug: slugSchema.optional(),
    excerpt: z.string().trim().max(500).optional().default(""),
    content: contentSchema,
    categories: categoriesSchema,
    status: z.enum(["draft", "published", "scheduled"]).optional(),
    isFeatured: z.boolean().optional(),
    scheduledAt: z.string().datetime().nullable().optional(),
    metaTitle: z.string().trim().max(180).optional().default(""),
    metaDescription: z.string().trim().max(300).optional().default(""),
    tags: tagsSchema.optional(),
};

export const createPostSchema = z
    .object(basePostSchema)
    .superRefine((data, ctx) => {
        if (data.status === "scheduled") {
            if (!data.scheduledAt) {
                ctx.addIssue({
                    code: "custom",
                    path: ["scheduledAt"],
                    message: "Scheduled date is required",
                });
            } else if (new Date(data.scheduledAt) <= new Date()) {
                ctx.addIssue({
                    code: "custom",
                    path: ["scheduledAt"],
                    message: "Scheduled date must be in the future",
                });
            }
        }
    });

export const updatePostSchema = z
    .object({
        title: basePostSchema.title.optional(),
        slug: basePostSchema.slug,
        excerpt: basePostSchema.excerpt,
        content: basePostSchema.content.optional(),
        categories: categoriesSchema.optional(),
        status: z.enum(["draft", "published", "scheduled"]).optional(),
        isFeatured: z.boolean().optional(),
        scheduledAt: z.string().datetime().nullable().optional(),
        metaTitle: basePostSchema.metaTitle,
        metaDescription: basePostSchema.metaDescription,
        tags: tagsSchema.optional(),
        removeImage: z.boolean().optional(),
    })
    .superRefine((data, ctx) => {
        if (data.status === "scheduled") {
            if (!data.scheduledAt) {
                ctx.addIssue({
                    code: "custom",
                    path: ["scheduledAt"],
                    message: "Scheduled date is required",
                });
            } else if (new Date(data.scheduledAt) <= new Date()) {
                ctx.addIssue({
                    code: "custom",
                    path: ["scheduledAt"],
                    message: "Scheduled date must be in the future",
                });
            }
        }
    });
