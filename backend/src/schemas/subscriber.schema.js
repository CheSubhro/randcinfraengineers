import { z } from "zod";

const emailSchema = z
    .string()
    .trim()
    .email("Please provide a valid email address.")
    .max(254, "Email must not exceed 254 characters.")
    .transform((value) => value.toLowerCase());

export const createSubscriberSchema = z.object({
    name: z
        .string()
        .trim()
        .max(150, "Name must not exceed 150 characters.")
        .optional()
        .default(""),

    email: emailSchema,

    consent: z
        .boolean()
        .refine(
            (value) => value === true,
            "You must agree to receive email updates."
        ),
});

export const updateSubscriberStatusSchema = z.object({
    status: z.enum(["active", "unsubscribed"], {
        error: "Invalid subscriber status.",
    }),
});

export const subscriberQuerySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),

    limit: z.coerce.number().int().min(1).max(100).default(10),

    search: z.string().trim().optional(),

    status: z.enum(["active", "unsubscribed"]).optional(),
});
