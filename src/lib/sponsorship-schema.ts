import { z } from "zod";

export const sponsorshipTiers = [
  "Platinum Partner",
  "Gold Partner",
  "Silver Partner",
  "Bronze Partner",
  "Custom partnership",
] as const;

export const sponsorshipInquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(120),
  company: z.string().trim().min(2, "Please enter your company or organisation").max(160),
  email: z.string().trim().email("Please enter a valid email address").max(200),
  tier: z.enum(sponsorshipTiers),
  message: z.string().trim().max(2000).optional().default(""),
});

export type SponsorshipInquiryInput = z.infer<typeof sponsorshipInquirySchema>;
