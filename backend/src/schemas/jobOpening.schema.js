import { z } from "zod";

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const jobOpeningBaseSchema = z.object({
    title: z
        .string()
        .trim()
        .min(3, "Job title must be at least 3 characters.")
        .max(150, "Job title cannot exceed 150 characters."),

    slug: z
        .string()
        .trim()
        .toLowerCase()
        .regex(slugRegex, "Invalid job slug.")
        .max(180)
        .optional(),

    department: z.string().trim().max(100).optional(),

    location: z.string().trim().min(2, "Location is required.").max(150),

    employmentType: z
        .enum(["full-time", "part-time", "contract", "internship", "temporary"])
        .default("full-time"),

    experience: z.string().trim().max(100).optional(),

    salaryRange: z.string().trim().max(100).optional(),

    vacancies: z.coerce
        .number()
        .int("Vacancies must be a whole number.")
        .min(1, "At least one vacancy is required.")
        .max(10000)
        .default(1),

    description: z
        .string()
        .trim()
        .min(20, "Job description must be at least 20 characters."),

    responsibilities: z.array(z.string().trim().min(1)).max(30).optional(),

    requirements: z.array(z.string().trim().min(1)).max(30).optional(),

    lastDate: z.coerce.date().nullable().optional(),

    status: z.enum(["draft", "published", "closed"]).optional(),

    isFeatured: z.boolean().optional(),
});

export const createJobOpeningSchema = jobOpeningBaseSchema;

export const updateJobOpeningSchema = jobOpeningBaseSchema.partial();
