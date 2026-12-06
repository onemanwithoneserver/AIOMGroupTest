import { z } from "zod";

export const contactServices = [
  "Select a specific service",
  "Software Development",
  "AI & Machine Learning Solutions",
  "PulseNeX Healthcare Platform",
  "Cloud Architecture & Migration",
  "Mobile App Development",
  "Comprehensive Digital Transformation",
  "Enterprise IT Consulting",
  "Other Inquiry",
] as const;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(100, "Name is too long."),
  company: z.string().trim().max(120, "Company name is too long.").optional(),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().max(40, "Phone number is too long.").optional(),
  service: z.enum(contactServices),
  message: z
    .string()
    .trim()
    .min(10, "Please include project details (at least 10 characters).")
    .max(2000, "Message must be under 2,000 characters."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
