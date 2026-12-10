import { z } from "zod";

const objectIdSchema = z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid ID.");

export const createCommentSchema = z.object({
    postId: objectIdSchema,

    parentId: objectIdSchema.nullable().optional(),

    name: z
        .string()
        .trim()
        .min(2, "Name must be at least 2 characters.")
        .max(100, "Name must not exceed 100 characters."),

    email: z
        .string()
        .trim()
        .email("Please provide a valid email address.")
        .max(254, "Email must not exceed 254 characters.")
        .transform((value) => value.toLowerCase()),

    content: z
        .string()
        .trim()
        .min(2, "Comment must be at least 2 characters.")
        .max(3000, "Comment must not exceed 3000 characters."),
});

export const updateCommentStatusSchema = z.object({
    status: z.enum(["pending", "approved", "rejected", "spam"], {
        error: "Invalid comment status.",
    }),
});

export const createCommentReplySchema = z.object({
    content: z
        .string()
        .trim()
        .min(2, "Reply must be at least 2 characters.")
        .max(3000, "Reply must not exceed 3000 characters."),
});

export const commentQuerySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),

    limit: z.coerce.number().int().min(1).max(100).default(10),

    search: z.string().trim().optional(),

    status: z.enum(["pending", "approved", "rejected", "spam"]).optional(),

    postId: objectIdSchema.optional(),
});

export const publicCommentQuerySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),

    limit: z.coerce.number().int().min(1).max(100).default(20),
});

