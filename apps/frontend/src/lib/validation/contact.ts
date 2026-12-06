import { z } from "zod";

export const INQUIRY_OPTIONS = [
  { value: "demo", label: "Product Demo" },
  { value: "enterprise", label: "Enterprise Inquiry" },
  { value: "partnership", label: "Partnership" },
  { value: "general", label: "General Question" },
] as const;

export const ContactFormSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid work email."),
  company: z.string().trim().optional(),
  inquiry: z.enum(["demo", "enterprise", "partnership", "general"]),
  message: z.string().trim().min(1, "Please include a brief message."),
});

export type ContactFormValues = z.infer<typeof ContactFormSchema>;
