import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { Check, Sparkles, Shirt, ChevronDown, Quote, ShieldCheck, Music2, Calendar, Clock, Loader2 } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { startMembershipCheckout, getPaymentStatus } from "@/lib/payments.functions";

import { MembershipJourney } from "@/components/site/MembershipJourney";
import {
  registrationSchema,
  genders,
  participationRoles,
  costumeSizes,
  type RegistrationInput,
} from "@/lib/registration-schema";


export const Route = createFileRoute("/join")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://seagullband.org/join" },
      { title: "Registration, Join Seagull Band 2026" },
      { name: "description", content: "Register for Seagull Band 2026. Choose Souvenir Membership ($100) or Standard Membership ($50), with live Naira pricing, and complete your registration online." },
      { property: "og:title", content: "Registration: Seagull Band 2026" },
      { property: "og:description", content: "Souvenir and Standard membership options with live Naira pricing and online registration." },
      { property: "og:image", content: img.g1 },
      { name: "twitter:image", content: img.g1 },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://seagullband.org/join" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: Membership,
});

type PlanKey = "souvenir" | "standard";

const plans: {
  key: PlanKey;
  name: string;
  tag: string;
  icon: typeof Sparkles;
  usd: number;
  image: string;
  body: string;
  perks: string[];
}[] = [
  {
    key: "souvenir",
    name: "Souvenir Membership",
    tag: "Keep your costume",
    icon: Sparkles,
    usd: 100,
    image: img.g1,
    body: "Participants receive a carnival costume and are allowed to keep it as a souvenir after the event.",
    perks: [
      "Official 2026 carnival costume",
      "Costume is yours to keep after the event",
      "Full parade participation",
      "Rehearsal and orientation access",
    ],
  },
  {
    key: "standard",
    name: "Standard Membership",
    tag: "Costume returned after carnival",
    icon: Shirt,
    usd: 50,
    image: img.g4,
    body: "Participants receive a carnival costume for use during the event. The costume is to be returned after Carnival.",
    perks: [
      "Official 2026 carnival costume on loan",
      "Costume returned after Carnival",
      "Full parade participation",
      "Rehearsal and orientation access",
    ],
  },
];

const sections = [
  "Frontline",
  "Mid-section",
  "Backline",
  "Kings & Queens",
  "Drum & Percussion",
  "Non-performing",
] as const;

const faqs = [
  {
    q: "How is my payment secured?",
    a: "All payments are processed through Paystack or Flutterwave over TLS. Seagull Band never sees or stores your card details, and every transaction returns a receipt to your email.",
  },
  {
    q: "What is the difference between Souvenir and Standard membership?",
    a: "Souvenir members keep their costume after the event. Standard members wear the costume for Carnival and return it afterwards.",
  },
  {
    q: "Do I have to live in Calabar?",
    a: "No. Members travel in from across Nigeria and abroad every year. We provide guidance on hotels and arrival during carnival week.",
  },
  {
    q: "What if my costume size changes?",
    a: "Fittings happen at the Mass Camp. Minor adjustments are made on-site by the studio at no extra cost.",
  },
  {
    q: "Can I get a refund?",
    a: "Registration fees are refundable up to 30 days before the grand parade, less a small processing fee. After that, membership converts to a credit toward the following season.",
  },
];

const testimonials = [
  {
    quote: "Walking with Seagull was the most electric week of my life. The costume, the crowd, the discipline of the rehearsals, everything felt world-class.",
    name: "Amaka Obi",
    role: "Member, 2024 and 2025",
    image: img.g2,
  },
  {
    quote: "I flew in from London and Seagull handled everything. I only had to show up and shine on Mary Slessor Avenue.",
    name: "Kelechi Umeh",
    role: "Member, 2025",
    image: img.g3,
  },
  {
    quote: "The Mass Camp orientation made it easy. Collected my costume, learned the routine, and was ready for the road.",
    name: "Bassey Effiom",
    role: "Member, 2025",
    image: img.g4,
  },
];

const FALLBACK_RATE = 1550;

function useUsdToNgn() {
  const [rate, setRate] = useState<number>(FALLBACK_RATE);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch("https://open.er-api.com/v6/latest/USD");
        const data = await res.json();
        const ngn = data?.rates?.NGN;
        if (!cancelled && typeof ngn === "number" && ngn > 0) {
          setRate(ngn);
          setLive(true);
        }
      } catch {
        /* keep fallback */
      }
    };
    load();
    const id = setInterval(load, 1000 * 60 * 60);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  return { rate, live };
}

const naira = (n: number) => `₦${Math.round(n).toLocaleString("en-NG")}`;

const emptyForm: RegistrationInput = {
  full_name: "",
  email: "",
  phone: "",
  gender: "Female",
  date_of_birth: "",
  address: "",
  city: "Calabar",
  country: "Nigeria",
  participation_role: "Dancer",
  tier: "Souvenir Membership",
  costume_size: undefined,
  emergency_contact_name: "",
  emergency_contact_phone: "",
  emergency_contact_relationship: "",
  notes: "",
};

function Membership() {
  const [plan, setPlan] = useState<PlanKey>("souvenir");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { rate, live } = useUsdToNgn();

  const selected = useMemo(() => plans.find((p) => p.key === plan)!, [plan]);

  const [form, setForm] = useState<RegistrationInput>(emptyForm);
  const [section, setSection] = useState<string>("");
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [provider, setProvider] = useState<"paystack" | "flutterwave">("paystack");
  const [payment, setPayment] = useState<{ status: string; amountNgn: number; tier: string | null } | null>(null);
  const startCheckout = useServerFn(startMembershipCheckout);
  const checkStatus = useServerFn(getPaymentStatus);

  const set = <K extends keyof RegistrationInput>(key: K, value: RegistrationInput[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  useEffect(() => {
    setForm((f) => ({
      ...f,
      tier: plan === "souvenir" ? "Souvenir Membership" : "Standard Membership",
    }));
  }, [plan]);

  // Returning from a provider checkout: verify and show the outcome.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reference = params.get("reference") || params.get("tx_ref");
    if (!reference) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await checkStatus({ data: { reference } });
        if (!cancelled) {
          setPayment(res);
          setDone(true);
          document.getElementById("register")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } catch {
        /* ignore */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [checkStatus]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (saving) return;
    setServerError(null);
    const parsed = registrationSchema.safeParse(form);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    if (!section) {
      setErrors({ section: "Select a preferred section" });
      return;
    }
    setErrors({});
    setSaving(true);
    const d = parsed.data;
    const notes = [section ? `Preferred section: ${section}` : "", d.notes || ""]
      .filter(Boolean)
      .join(" | ");
    try {
      const res = await startCheckout({
        data: {
          provider,
          amount_usd: selected.usd as 100 | 50,
          registration: { ...d, notes },
        },
      });
      window.location.href = res.checkoutUrl;
    } catch (err) {
      setSaving(false);
      setServerError(
        err instanceof Error && err.message
          ? err.message
          : "We couldn't start your payment. Please try again in a moment.",
      );
    }
  }



  return (
    <PageShell>
      <PageHeader
        eyebrow="Registration 2026"
        title="Belong to the band."
        intro="Two ways to walk with Seagull. Choose your membership, complete the registration form, and secure your place on the road."
        image={img.g1}
      />

      {/* Trust strip */}
      <div className="border-y border-border/60 bg-[color:var(--ivory-deep)]">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-xs tracking-widest uppercase text-foreground/60">
          <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-carnival" /> Secure Paystack Checkout</span>
          <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-carnival" /> Flutterwave Verified</span>
          <span className="inline-flex items-center gap-2"><Music2 className="h-4 w-4 text-carnival" /> 500+ Members Strong</span>
        </div>
      </div>

      <MembershipJourney />

      {/* Membership options */}
      <section id="memberships" className="mx-auto max-w-7xl px-6 py-20 md:py-28">

        <div className="max-w-2xl">
          <div className="eyebrow">Membership options</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-crimson leading-tight">Choose your membership.</h2>
          <p className="mt-4 text-foreground/70">
            Prices are set in US dollars. Naira equivalents update automatically with the current exchange rate
            {live ? "" : " (indicative)"}.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {plans.map((p) => {
            const active = p.key === plan;
            return (
              <button
                key={p.key}
                onClick={() => setPlan(p.key)}
                className={`group relative overflow-hidden rounded-sm border text-left transition ${
                  active ? "border-carnival ring-2 ring-carnival/40" : "border-border/70 hover:border-carnival"
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-crimson/90 via-crimson/20 to-transparent" />
                  <div className="absolute top-4 left-4 grid h-10 w-10 place-items-center rounded-full bg-ivory/90 text-crimson">
                    <p.icon className="h-5 w-5" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                    <div className="text-[10px] tracking-widest uppercase text-gold">{p.tag}</div>
                    <div className="mt-1 font-display text-3xl leading-tight">{p.name}</div>
                  </div>
                </div>
                <div className="p-6 bg-ivory">
                  <div className="font-display text-4xl text-crimson">${p.usd}</div>
                  <div className="mt-1 text-sm text-carnival">{naira(p.usd * rate)}</div>
                  <p className="mt-4 text-sm text-foreground/75 leading-relaxed">{p.body}</p>
                  <ul className="mt-5 space-y-1.5">
                    {p.perks.map((k) => (
                      <li key={k} className="flex gap-2 text-xs text-foreground/75">
                        <Check className="h-3.5 w-3.5 text-carnival mt-0.5 shrink-0" /> {k}
                      </li>
                    ))}
                  </ul>
                  <div className={`mt-6 text-xs tracking-widest uppercase ${active ? "text-carnival" : "text-foreground/50"}`}>
                    {active ? "Selected" : "Select"}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Registration form + summary */}
      <section id="register" className="bg-crimson text-ivory">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="eyebrow !text-gold">Registration</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl text-ivory leading-tight">Reserve your place for 2026.</h2>
            <p className="mt-4 text-ivory/80 max-w-xl">
              You&apos;re registering for <span className="text-gold">{selected.name}</span>. Complete the form to secure your costume and section.
            </p>

            {done ? (
              <div className="mt-10 rounded-sm border border-gold/50 bg-ivory/[0.08] backdrop-blur-sm p-10 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold text-crimson">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="mt-6 font-display text-3xl md:text-4xl text-ivory">
                  {payment?.status === "paid"
                    ? "Payment confirmed"
                    : payment && payment.status !== "unknown"
                      ? "Payment pending"
                      : "Registration received"}
                </h3>
                <p className="mt-4 text-ivory/80 max-w-lg mx-auto">
                  {payment?.status === "paid"
                    ? `Thank you. Your ${payment.tier ?? "membership"} payment of ${naira(payment.amountNgn)} has been received. Our membership desk will contact you with rehearsal dates and costume details.`
                    : payment && payment.status !== "unknown"
                      ? "We have your registration, but we have not received a confirmed payment yet. If you were charged, it will confirm shortly and our membership desk will follow up."
                      : "Thank you for registering with Seagull Band. Our membership desk will contact you with next steps, rehearsal dates and costume details."}
                </p>

                <button
                  onClick={() => { setDone(false); setPayment(null); }}
                  className="mt-8 inline-flex items-center gap-2 border border-ivory/40 px-6 py-3 text-sm tracking-widest uppercase text-ivory hover:bg-gold hover:text-crimson hover:border-gold transition"
                >
                  Register another person
                </button>
              </div>
            ) : (
            <form onSubmit={onSubmit} noValidate className="mt-10 grid gap-5 md:grid-cols-2">
              <Field label="Full name" required error={errors.full_name}>
                <input type="text" aria-label="Full name" maxLength={120} className="input" placeholder="Ada Effiom"
                  value={form.full_name} onChange={(e) => set("full_name", e.target.value)} />
              </Field>
              <Field label="Email address" required error={errors.email}>
                <input type="email" aria-label="Email address" maxLength={255} className="input" placeholder="you@email.com"
                  value={form.email} onChange={(e) => set("email", e.target.value)} />
              </Field>
              <Field label="Phone number" required error={errors.phone}>
                <input type="tel" aria-label="Phone number" maxLength={30} className="input" placeholder="+234 800 000 0000"
                  value={form.phone} onChange={(e) => set("phone", e.target.value)} />
              </Field>
              <Field label="Country" error={errors.country}>
                <input type="text" aria-label="Country" maxLength={60} className="input" placeholder="Nigeria"
                  value={form.country ?? ""} onChange={(e) => set("country", e.target.value)} />
              </Field>
              <Field label="City" error={errors.city}>
                <input type="text" aria-label="City" maxLength={60} className="input" placeholder="Calabar"
                  value={form.city ?? ""} onChange={(e) => set("city", e.target.value)} />
              </Field>
              <Field label="Gender" required error={errors.gender}>
                <select aria-label="Gender" className="input" value={form.gender}
                  onChange={(e) => set("gender", e.target.value as RegistrationInput["gender"])}>
                  {genders.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </Field>
              <Field label="Date of birth" required error={errors.date_of_birth}>
                <input type="date" aria-label="Date of birth" className="input"
                  value={form.date_of_birth} onChange={(e) => set("date_of_birth", e.target.value)} />
              </Field>
              <Field label="Role in the band" required error={errors.participation_role}>
                <select aria-label="Role in the band" className="input" value={form.participation_role}
                  onChange={(e) => set("participation_role", e.target.value as RegistrationInput["participation_role"])}>
                  {participationRoles.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </Field>
              <Field label="Emergency contact name" required error={errors.emergency_contact_name}>
                <input type="text" aria-label="Emergency contact name" maxLength={120} className="input" placeholder="Full name"
                  value={form.emergency_contact_name} onChange={(e) => set("emergency_contact_name", e.target.value)} />
              </Field>
              <Field label="Emergency contact phone" required error={errors.emergency_contact_phone}>
                <input type="tel" aria-label="Emergency contact phone" maxLength={30} className="input" placeholder="+234 800 000 0000"
                  value={form.emergency_contact_phone} onChange={(e) => set("emergency_contact_phone", e.target.value)} />
              </Field>
              <Field label="Preferred section" required error={errors.section}>
                <select aria-label="Preferred section" className="input" value={section} onChange={(e) => setSection(e.target.value)}>
                  <option value="" disabled>Select section</option>
                  {sections.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </Field>
              <Field label="Costume size">
                <select aria-label="Costume size" className="input" value={form.costume_size ?? ""}
                  onChange={(e) => set("costume_size", (e.target.value || undefined) as RegistrationInput["costume_size"])}>
                  <option value="">Not sure yet</option>
                  {costumeSizes.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </Field>
              <Field label="Membership type" required>
                <select aria-label="Membership type" value={plan} onChange={(e) => setPlan(e.target.value as PlanKey)} className="input">
                  {plans.map((p) => (
                    <option key={p.key} value={p.key}>{`${p.name} ($${p.usd})`}</option>
                  ))}
                </select>
              </Field>
              <div className="md:col-span-2">
                <Field label="Anything else we should know?">
                  <textarea rows={3} aria-label="Additional notes" maxLength={1000} className="input resize-none"
                    value={form.notes ?? ""} onChange={(e) => set("notes", e.target.value)} />
                </Field>
              </div>

              <label className="md:col-span-2 flex items-start gap-3 text-sm text-ivory/80">
                <input type="checkbox" required className="mt-1 h-4 w-4 accent-gold"
                  checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                <span>I agree to Seagull Band&apos;s membership terms, rehearsal commitment and code of conduct.</span>
              </label>

              {serverError && <p className="md:col-span-2 text-sm text-gold">{serverError}</p>}

              <div className="md:col-span-2 mt-4">
                <div className="eyebrow !text-gold">Pay with</div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {(["paystack", "flutterwave"] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setProvider(p)}
                      aria-pressed={provider === p}
                      className={`rounded-sm border px-5 py-4 text-left text-sm transition ${
                        provider === p
                          ? "border-gold bg-ivory/[0.12] text-ivory"
                          : "border-ivory/25 text-ivory/70 hover:border-gold/60"
                      }`}
                    >
                      <span className="block tracking-widest uppercase text-xs text-gold">
                        {p === "paystack" ? "Paystack" : "Flutterwave"}
                      </span>
                      <span className="mt-1 block text-ivory/70 text-xs">
                        {p === "paystack" ? "Card, bank transfer, USSD" : "Card, bank, mobile money"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2 mt-2 grid gap-3 sm:grid-cols-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="group inline-flex items-center justify-center gap-3 bg-gold text-crimson px-6 py-4 text-sm tracking-widest uppercase font-medium hover:bg-ivory transition disabled:opacity-60"
                >
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  {saving ? "Redirecting to checkout" : `Register and pay ${naira(selected.usd * rate)}`}
                </button>
              </div>
              <p className="md:col-span-2 text-[11px] text-ivory/60">
                You will be redirected to a secure {provider === "paystack" ? "Paystack" : "Flutterwave"} checkout. Seagull Band never sees your card details.
              </p>

            </form>
            )}


            {/* Rehearsal information */}
            <div className="mt-14 relative overflow-hidden rounded-sm border border-gold/40 bg-ivory/[0.06] backdrop-blur-sm p-8 md:p-10">
              <div className="flex items-start gap-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/60 text-gold">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <div className="eyebrow !text-gold">Rehearsal information</div>
                  <h3 className="mt-3 font-display text-2xl md:text-3xl text-ivory leading-snug">The road to the parade.</h3>
                  <p className="mt-4 text-ivory/80 leading-relaxed max-w-2xl">
                    Performing sections begin rehearsals 45 days before Carnival. Members in non-performing sections are not
                    required to attend regular rehearsals but should report to the Mass Camp 48 hours before Carnival for a soft
                    rehearsal, orientation, and costume collection.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-xs tracking-widest uppercase text-ivory/60">
                    <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4 text-gold" /> Rehearsals open 45 days out</span>
                    <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4 text-gold" /> Mass Camp, 48 hours before</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Summary card */}
          <aside className="lg:col-span-5">
            <div className="sticky top-28 rounded-sm border border-ivory/25 bg-ivory/[0.06] backdrop-blur-sm p-8">
              <div className="eyebrow !text-gold">Your membership</div>
              <div className="mt-3 flex items-center gap-4">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-gold/60 text-gold">
                  <selected.icon className="h-6 w-6" />
                </span>
                <div>
                  <div className="font-display text-3xl text-ivory">{selected.name}</div>
                  <div className="text-xs tracking-widest uppercase text-ivory/60">{selected.tag}</div>
                </div>
              </div>

              <div className="mt-8 flex items-baseline justify-between border-b border-ivory/20 pb-4">
                <span className="text-ivory/70 text-sm">Membership fee</span>
                <div className="text-right">
                  <div className="font-display text-3xl text-gold">${selected.usd}</div>
                  <div className="mt-1 text-xs text-ivory/70">{naira(selected.usd * rate)}</div>
                </div>
              </div>
              <div className="mt-2 text-xs text-ivory/60">
                Naira equivalent at {naira(rate)} per $1{live ? ", updated live" : ", indicative rate"}.
              </div>

              <ul className="mt-6 space-y-3">
                {selected.perks.map((p) => (
                  <li key={p} className="flex gap-3 text-sm text-ivory/85">
                    <Check className="h-4 w-4 text-gold mt-0.5 shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[color:var(--ivory-deep)]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="max-w-2xl">
            <div className="eyebrow">Voices of the band</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl text-crimson leading-tight">Members on their season.</h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="group relative overflow-hidden rounded-sm border border-border/60 bg-ivory">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={t.image} alt={t.name} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-crimson/85 via-crimson/10 to-transparent" />
                  <Quote className="absolute top-5 right-5 h-8 w-8 text-gold/80" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                    <blockquote className="font-display text-lg leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
                    <div className="mt-4 text-[11px] tracking-widest uppercase text-gold">{t.name}</div>
                    <div className="text-xs text-ivory/75">{t.role}</div>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-6 py-20 md:py-28">
        <div className="text-center">
          <div className="eyebrow">Questions</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-crimson leading-tight">Frequently asked.</h2>
        </div>

        <div className="mt-14 divide-y divide-border border-y border-border">
          {faqs.map((f, i) => {
            const open = openFaq === i;
            return (
              <button key={f.q} onClick={() => setOpenFaq(open ? null : i)} className="w-full py-6 text-left">
                <div className="flex items-center justify-between gap-6">
                  <span className="font-display text-xl md:text-2xl text-crimson">{f.q}</span>
                  <ChevronDown className={`h-5 w-5 text-carnival shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
                </div>
                {open && <p className="mt-4 text-foreground/75 leading-relaxed max-w-3xl reveal">{f.a}</p>}
              </button>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden">
        <img src={img.parade} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-crimson/85" />
        <div className="relative mx-auto max-w-4xl px-6 py-24 md:py-32 text-center text-ivory">
          <div className="eyebrow !text-gold">The band awaits</div>
          <h2 className="mt-4 font-display text-4xl md:text-6xl leading-tight text-balance">
            Register now, join us on the parade.
          </h2>
          <p className="mt-6 max-w-xl mx-auto text-ivory/85">
            Complete registration in under three minutes and pay securely with Paystack or Flutterwave.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#register"
              className="inline-flex items-center gap-2 bg-gold text-crimson px-8 py-4 text-sm tracking-widest uppercase font-medium hover:bg-ivory transition"
            >
              Register now
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Field({ label, required, error, children }: { label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[11px] tracking-widest uppercase text-ivory/70 mb-2">
        {label}{required && <span className="text-gold"> *</span>}
      </span>
      {children}
      {error && <span className="mt-2 block text-xs text-gold">{error}</span>}
    </label>
  );
}
