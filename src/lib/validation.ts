import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid work or personal email address.")
    .max(160, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long.")
    .refine(
      (val) => val === "" || /^[+\d\s\-()]{7,25}$/.test(val),
      "Please enter a valid phone number."
    )
    .optional()
    .default(""),
  company: z
    .string()
    .trim()
    .max(120, "Company name must be 120 characters or fewer.")
    .optional()
    .default(""),
  service: z.enum([
    "Website Development",
    "E-commerce",
    "Custom Software",
    "Software Customization",
    "CRM Solutions",
    "Business Automation",
    "Integrations",
    "AI Solutions",
    "Teksynk CRM Demo",
    "Teksynk HRMS Updates",
    "TekChat Inquiry",
    "TekMeet Inquiry",
    "General Inquiry",
  ]),
  message: z
    .string()
    .trim()
    .min(15, "Please share a few details about your project (at least 15 characters).")
    .max(3000, "Message must be 3,000 characters or fewer."),
  website: z.string().max(0).optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const SERVICE_OPTIONS: ContactFormValues["service"][] = [
  "Website Development",
  "E-commerce",
  "Custom Software",
  "Software Customization",
  "CRM Solutions",
  "Business Automation",
  "Integrations",
  "AI Solutions",
  "Teksynk CRM Demo",
  "Teksynk HRMS Updates",
  "TekChat Inquiry",
  "TekMeet Inquiry",
  "General Inquiry",
];
