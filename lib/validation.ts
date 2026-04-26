import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name is too short")
    .max(100, "Name is too long"),
  email: z
    .string()
    .trim()
    .email("Enter a valid email")
    .max(200),
  message: z
    .string()
    .trim()
    .min(10, "Tell me a bit more")
    .max(4000, "Message is too long"),
});

export type ContactInput = z.infer<typeof contactSchema>;
