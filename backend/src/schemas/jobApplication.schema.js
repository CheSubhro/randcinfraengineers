import { z } from "zod";

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const createJobApplicationSchema = z.object({
    jobId: z.string().regex(objectIdRegex, "Invalid job opening ID."),

    applicantName: z
        .string()
        .trim()
        .min(3, "Name must be at least 3 characters.")
        .max(150),

    email: z
        .string()
        .trim()
        .email("Please provide a valid email address.")
        .max(254)
        .transform((value) => value.toLowerCase()),

    phone: z
        .string()
        .trim()
        .min(7, "Please provide a valid phone number.")
        .max(20),

    currentLocation: z.string().trim().max(150).optional().default(""),

    experience: z.string().trim().max(100).optional().default(""),

    coverLetter: z.string().trim().max(3000).optional().default(""),
});

export const updateJobApplicationStatusSchema = z.object({
    status: z.enum([
        "new",
        "under-review",
        "shortlisted",
        "rejected",
        "selected",
    ]),
});

export const updateJobApplicationNotesSchema = z.object({
    adminNotes: z
        .string()
        .trim()
        .max(3000, "Admin notes cannot exceed 3000 characters."),
});
