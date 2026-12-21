import type { RegistrationInput } from "@/lib/registration-schema";

export function prepareRegistrationSubmission(
  registration: RegistrationInput,
  section: string,
): RegistrationInput {
  const notes = [section ? `Preferred section: ${section}` : "", registration.notes || ""]
    .filter(Boolean)
    .join(" | ");

  return { ...registration, notes };
}