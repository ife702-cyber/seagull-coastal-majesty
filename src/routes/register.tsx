import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { supabase } from "@/integrations/supabase/client";
import {
  registrationSchema,
  genders,
  participationRoles,
  tiers,
  costumeSizes,
  type RegistrationInput,
} from "@/lib/registration-schema";
import { Check, Loader2 } from "lucide-react";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Register: Join Seagull Band 2026" },
      {
        name: "description",
        content:
          "Register with Seagull Band for the 2026 Carnival Calabar season. Share your details, role and emergency contact to secure your place in the band.",
      },
      { property: "og:title", content: "Register with Seagull Band" },
      {
        property: "og:description",
        content: "Complete your Seagull Band registration for the 2026 Carnival Calabar season.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: img.g1 },
      { name: "twitter:image", content: img.g1 },
    ],
  }),
  component: RegisterPage,
});

const emptyForm: RegistrationInput = {
  full_name: "",
  email: "",
  phone: "",
  gender: "Female",
  date_of_birth: "",
  address: "",
  city: "",
  country: "Nigeria",
  participation_role: "Dancer",
  tier: undefined,
  costume_size: undefined,
  emergency_contact_name: "",
  emergency_contact_phone: "",
  emergency_contact_relationship: "",
  notes: "",
};

const fieldClass =
  "w-full bg-transparent border-b border-border focus:border-carnival outline-none py-3 text-foreground";

function Row({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-6 md:grid-cols-2">{children}</div>;
}

function RegisterPage() {
  const [form, setForm] = useState<RegistrationInput>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const set = <K extends keyof RegistrationInput>(key: K, value: RegistrationInput[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);
    const parsed = registrationSchema.safeParse(form);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setSaving(true);
    const d = parsed.data;
    const { error } = await supabase.from("registrations").insert({
      full_name: d.full_name,
      email: d.email,
      phone: d.phone,
      gender: d.gender,
      date_of_birth: d.date_of_birth,
      address: d.address || null,
      city: d.city || null,
      country: d.country || null,
      participation_role: d.participation_role,
      tier: d.tier ?? null,
      costume_size: d.costume_size ?? null,
      emergency_contact_name: d.emergency_contact_name,
      emergency_contact_phone: d.emergency_contact_phone,
      emergency_contact_relationship: d.emergency_contact_relationship || null,
      notes: d.notes || null,
    });
    setSaving(false);
    if (error) {
      setServerError("We couldn't save your registration. Please try again in a moment.");
      return;
    }
    setDone(true);
    setForm(emptyForm);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <PageShell>
      <PageHeader
        eyebrow="Registration"
        title="Register with the band."
        intro="Every member of Seagull Band is registered before the season begins. Share your details below and our membership desk will be in touch."
        image={img.g1}
      />

      <section className="mx-auto max-w-4xl px-6 pb-32">
        {done ? (
          <div className="rounded-3xl border border-gold/40 bg-ivory/60 p-10 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-crimson text-ivory">
              <Check className="h-6 w-6" />
            </div>
            <h2 className="mt-6 font-display text-4xl text-foreground">Registration received</h2>
            <p className="mt-4 text-muted-foreground">
              Thank you for registering with Seagull Band. Our membership desk will contact you with
              next steps, rehearsal dates and costume details.
            </p>
            <button
              onClick={() => setDone(false)}
              className="mt-8 rounded-full border border-border px-6 py-3 text-sm hover:bg-crimson hover:text-ivory hover:border-crimson transition"
            >
              Register another person
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-12">
            <div className="space-y-8">
              <h2 className="eyebrow">Personal details</h2>
              <Row>
                <Field label="Full name" error={errors.full_name}>
                  <input
                    className={fieldClass}
                    aria-label="Full name"
                    value={form.full_name}
                    onChange={(e) => set("full_name", e.target.value)}
                  />
                </Field>
                <Field label="Email" error={errors.email}>
                  <input
                    type="email"
                    className={fieldClass}
                    aria-label="Email"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                  />
                </Field>
              </Row>
              <Row>
                <Field label="Phone number" error={errors.phone}>
                  <input
                    className={fieldClass}
                    aria-label="Phone number"
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                  />
                </Field>
                <Field label="Date of birth" error={errors.date_of_birth}>
                  <input
                    type="date"
                    className={fieldClass}
                    aria-label="Date of birth"
                    value={form.date_of_birth}
                    onChange={(e) => set("date_of_birth", e.target.value)}
                  />
                </Field>
              </Row>
              <Row>
                <Field label="Gender" error={errors.gender}>
                  <select
                    className={fieldClass}
                    aria-label="Gender"
                    value={form.gender}
                    onChange={(e) => set("gender", e.target.value as RegistrationInput["gender"])}
                  >
                    {genders.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Country">
                  <input
                    className={fieldClass}
                    aria-label="Country"
                    value={form.country ?? ""}
                    onChange={(e) => set("country", e.target.value)}
                  />
                </Field>
              </Row>
              <Row>
                <Field label="City">
                  <input
                    className={fieldClass}
                    aria-label="City"
                    value={form.city ?? ""}
                    onChange={(e) => set("city", e.target.value)}
                  />
                </Field>
                <Field label="Address">
                  <input
                    className={fieldClass}
                    aria-label="Address"
                    value={form.address ?? ""}
                    onChange={(e) => set("address", e.target.value)}
                  />
                </Field>
              </Row>
            </div>

            <div className="space-y-8">
              <h2 className="eyebrow">Participation</h2>
              <Row>
                <Field label="Role in the band" error={errors.participation_role}>
                  <select
                    className={fieldClass}
                    aria-label="Role in the band"
                    value={form.participation_role}
                    onChange={(e) =>
                      set("participation_role", e.target.value as RegistrationInput["participation_role"])
                    }
                  >
                    {participationRoles.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Membership tier">
                  <select
                    className={fieldClass}
                    aria-label="Membership tier"
                    value={form.tier ?? ""}
                    onChange={(e) =>
                      set("tier", (e.target.value || undefined) as RegistrationInput["tier"])
                    }
                  >
                    <option value="">Undecided</option>
                    {tiers.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>
              </Row>
              <Row>
                <Field label="Costume size">
                  <select
                    className={fieldClass}
                    aria-label="Costume size"
                    value={form.costume_size ?? ""}
                    onChange={(e) =>
                      set("costume_size", (e.target.value || undefined) as RegistrationInput["costume_size"])
                    }
                  >
                    <option value="">Not sure yet</option>
                    {costumeSizes.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </Field>
              </Row>
            </div>

            <div className="space-y-8">
              <h2 className="eyebrow">Emergency contact</h2>
              <Row>
                <Field label="Contact name" error={errors.emergency_contact_name}>
                  <input
                    className={fieldClass}
                    aria-label="Emergency contact name"
                    value={form.emergency_contact_name}
                    onChange={(e) => set("emergency_contact_name", e.target.value)}
                  />
                </Field>
                <Field label="Contact phone" error={errors.emergency_contact_phone}>
                  <input
                    className={fieldClass}
                    aria-label="Emergency contact phone"
                    value={form.emergency_contact_phone}
                    onChange={(e) => set("emergency_contact_phone", e.target.value)}
                  />
                </Field>
              </Row>
              <Field label="Relationship">
                <input
                  className={fieldClass}
                  aria-label="Emergency contact relationship"
                  value={form.emergency_contact_relationship ?? ""}
                  onChange={(e) => set("emergency_contact_relationship", e.target.value)}
                />
              </Field>
              <Field label="Anything else we should know?">
                <textarea
                  rows={4}
                  className={`${fieldClass} resize-none`}
                  aria-label="Additional notes"
                  value={form.notes ?? ""}
                  onChange={(e) => set("notes", e.target.value)}
                />
              </Field>
            </div>

            {serverError && <p className="text-sm text-crimson">{serverError}</p>}

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-3 rounded-full bg-crimson px-9 py-4 text-sm tracking-wide text-ivory transition hover:bg-carnival disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {saving ? "Submitting" : "Submit registration"}
            </button>
          </form>
        )}
      </section>
    </PageShell>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <span className="eyebrow block mb-2">{label}</span>
      {children}
      {error && <p className="mt-2 text-xs text-crimson">{error}</p>}
    </div>
  );
}
