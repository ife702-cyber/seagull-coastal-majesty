import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address").max(200),
  source: z.string().trim().max(40).optional(),
});

export const voteNotifySchema = z.object({
  email: z.string().trim().email("Enter a valid email address").max(200),
  full_name: z.string().trim().max(120).optional().or(z.literal("")),
});

export const contactMessageSchema = z.object({
  enquiry_type: z.enum(["general", "media", "partnership"]).default("general"),
  name: z.string().trim().min(2, "Enter your name").max(120),
  email: z.string().trim().email("Enter a valid email address").max(200),
  organisation: z.string().trim().max(160).optional().or(z.literal("")),
  subject: z.string().trim().max(200).optional().or(z.literal("")),
  message: z.string().trim().min(5, "Please write a short message").max(2000),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type VoteNotifyInput = z.infer<typeof voteNotifySchema>;
export type ContactMessageInput = z.infer<typeof contactMessageSchema>;
