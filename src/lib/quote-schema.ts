import { z } from "zod";

export const companySizes = [
  "Under 250 employees",
  "250 – 1,000 employees",
  "1,000 – 5,000 employees",
  "More than 5,000 employees",
];

export const budgets = [
  "Under $25,000",
  "$25,000 – $100,000",
  "$100,000 – $500,000",
  "More than $500,000",
  "Not sure yet",
];

export const timelines = ["As soon as possible", "Within 3 months", "3 – 6 months", "Flexible"];

export const quoteSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "That name is too long"),
  email: z.string().trim().email("Please enter a valid work email").max(255),
  company: z.string().trim().min(1, "Please enter your company").max(150),
  companySize: z.string().min(1, "Please choose a company size").max(60),
  service: z.string().min(1, "Please choose a service").max(80),
  budget: z.string().min(1, "Please choose a budget range").max(60),
  timeline: z.string().min(1, "Please choose a timeline").max(60),
  details: z
    .string()
    .trim()
    .min(20, "Please describe the project in at least 20 characters")
    .max(5000, "Please keep the description under 5,000 characters"),
  // Hidden field a person leaves empty; anything in it marks the request as automated.
  trap: z.string().max(200).default(""),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
