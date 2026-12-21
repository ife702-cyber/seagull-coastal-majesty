import { test } from "node:test";
import assert from "node:assert/strict";
import { prepareRegistrationSubmission } from "./membership-registration";
import type { RegistrationInput } from "./registration-schema";

const registration: RegistrationInput = {
  full_name: "Ada Example",
  email: "ada@example.com",
  phone: "+2348000000000",
  gender: "Prefer not to say",
  date_of_birth: "2000-01-01",
  address: "",
  city: "Calabar",
  country: "Nigeria",
  participation_role: "Dancer",
  tier: "Souvenir Membership",
  costume_size: "M",
  emergency_contact_name: "Alex Example",
  emergency_contact_phone: "+2348111111111",
  emergency_contact_relationship: "Sibling",
  notes: "I have dance experience.",
};

test("registration submission retains form details without payment fields", () => {
  const prepared = prepareRegistrationSubmission(registration, "Frontline");

  assert.equal(prepared.full_name, "Ada Example");
  assert.equal(prepared.tier, "Souvenir Membership");
  assert.equal(prepared.notes, "Preferred section: Frontline | I have dance experience.");
  assert.equal("provider" in prepared, false);
  assert.equal("amount_usd" in prepared, false);
  assert.equal("amount_ngn" in prepared, false);
});