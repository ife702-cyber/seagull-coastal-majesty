import { z } from "zod";

export const genders = ["Female", "Male", "Prefer not to say"] as const;
export const participationRoles = [
  "Dancer",
  "Designer",
  "Volunteer",
  "Diaspora Member",
  "Supporter",
] as const;
export const tiers = ["Souvenir Membership", "Standard Membership"] as const;
export const costumeSizes = ["XS", "S", "M", "L", "XL", "XXL"] as const;

export const registrationSchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name").max(120),
  email: z.string().trim().email("Enter a valid email address").max(255),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(30),
  gender: z.enum(genders, { message: "Select a gender" }),
  date_of_birth: z
    .string()
    .min(1, "Enter your date of birth")
    .refine((v) => {
      const d = new Date(v);
      if (Number.isNaN(d.getTime())) return false;
      const age = (Date.now() - d.getTime()) / (365.25 * 24 * 3600 * 1000);
      return age >= 10 && age <= 100;
    }, "Enter a valid date of birth"),
  address: z.string().trim().max(200).optional().or(z.literal("")),
  city: z.string().trim().max(80).optional().or(z.literal("")),
  country: z.string().trim().max(80).optional().or(z.literal("")),
  participation_role: z.enum(participationRoles, { message: "Select a role" }),
  tier: z.enum(tiers).optional(),
  costume_size: z.enum(costumeSizes).optional(),
  emergency_contact_name: z.string().trim().min(2, "Enter an emergency contact name").max(120),
  emergency_contact_phone: z.string().trim().min(7, "Enter a valid phone number").max(30),
  emergency_contact_relationship: z.string().trim().max(60).optional().or(z.literal("")),
  notes: z.string().trim().max(1000).optional().or(z.literal("")),
});

export type RegistrationInput = z.infer<typeof registrationSchema>;
