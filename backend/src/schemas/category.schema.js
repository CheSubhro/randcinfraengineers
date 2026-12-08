import { z } from "zod";

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const parentIdSchema = z.preprocess(
    (value) => (value === "" ? null : value),
    z
        .string()
        .regex(/^[0-9a-fA-F]{24}$/, "Invalid parent category ID")
        .nullable()
        .optional()
);

const booleanSchema = z.preprocess((value) => {
    if (value === "true") return true;
    if (value === "false") return false;
    return value;
}, z.boolean());

export const createCategorySchema = z.object({
    name: z.string().trim().min(2).max(80),

    slug: z.preprocess(
        (value) => (value === "" ? undefined : value),
        z.string().trim().min(2).max(100).regex(slugRegex).optional()
    ),

    description: z.string().trim().max(500).optional().default(""),

    parentId: parentIdSchema,

    isActive: booleanSchema.optional().default(true),
});

export const updateCategorySchema = z.object({
    name: z.string().trim().min(2).max(80).optional(),

    slug: z.preprocess(
        (value) => (value === "" ? undefined : value),
        z.string().trim().min(2).max(100).regex(slugRegex).optional()
    ),

    description: z.string().trim().max(500).optional(),

    parentId: parentIdSchema,

    isActive: booleanSchema.optional(),

    removeImage: booleanSchema.optional(),
});
