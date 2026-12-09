import { z } from "zod";

const booleanSchema = z.preprocess((value) => {
    if (value === "true") return true;
    if (value === "false") return false;
    return value;
}, z.boolean());

export const createTagSchema = z.object({
    name: z.string().trim().min(2).max(40),
    slug: z.string().trim().max(60).optional().or(z.literal("")),
    description: z.string().trim().max(200).optional().default(""),
    color: z
        .string()
        .regex(/^#[0-9A-Fa-f]{6}$/)
        .optional()
        .default("#64748B"),
    isActive: booleanSchema.optional().default(true),
});

export const updateTagSchema = z
    .object({
        name: z.string().trim().min(2).max(40).optional(),
        slug: z.string().trim().max(60).optional(),
        description: z.string().trim().max(200).optional(),
        color: z
            .string()
            .regex(/^#[0-9A-Fa-f]{6}$/)
            .optional(),
        isActive: booleanSchema.optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
        message: "At least one field is required",
    });
