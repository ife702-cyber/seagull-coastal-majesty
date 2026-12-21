import { createServerFn } from "@tanstack/react-start";
import { registrationSchema } from "@/lib/registration-schema";

export const submitMembershipRegistration = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => registrationSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: inserted, error } = await supabaseAdmin
      .from("registrations")
      .insert({
        full_name: data.full_name,
        email: data.email,
        phone: data.phone,
        gender: data.gender,
        date_of_birth: data.date_of_birth,
        address: data.address || null,
        city: data.city || null,
        country: data.country || null,
        participation_role: data.participation_role,
        tier: data.tier ?? null,
        costume_size: data.costume_size ?? null,
        emergency_contact_name: data.emergency_contact_name,
        emergency_contact_phone: data.emergency_contact_phone,
        emergency_contact_relationship: data.emergency_contact_relationship || null,
        notes: data.notes || null,
      })
      .select("id")
      .single();

    if (error || !inserted) {
      console.error("Registration insert failed", error);
      throw new Error("We couldn't save your registration. Please try again in a moment.");
    }

    return { registrationId: inserted.id as string };
  });