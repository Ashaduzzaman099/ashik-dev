import { z } from "zod";

export const contactSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters.")
      .max(80, "Name must not exceed 80 characters."),

    email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .max(254, "Email address is too long."),

    subject: z
      .string()
      .trim()
      .min(3, "Subject must be at least 3 characters.")
      .max(120, "Subject must not exceed 120 characters."),

    message: z
      .string()
      .trim()
      .min(20, "Message must be at least 20 characters.")
      .max(3000, "Message must not exceed 3000 characters."),

    website: z.string().max(0).optional(),
  })
  .strict();

export type ContactFormValues = z.infer<typeof contactSchema>;
