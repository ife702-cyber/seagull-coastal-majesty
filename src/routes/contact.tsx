import { createFileRoute } from "@tanstack/react-router";
import { useState, useId } from "react";
import { useServerFn } from "@tanstack/react-start";
import { NewsletterForm } from "@/components/site/NewsletterForm";
import { submitContactMessage } from "@/lib/engagement.functions";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { socialLinks } from "@/lib/social";
import { Mail, MapPin, Phone, Send, MessageCircle, Instagram, Facebook, Newspaper, Handshake, HelpCircle, Youtube } from "lucide-react";
import { img } from "@/assets/images";
import { TikTokIcon } from "@/components/site/TikTokIcon";
import { XIcon } from "@/components/site/XIcon";


export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://seagullband.org/contact" },
      { title: "Contact: Seagull Band" },
      { name: "description", content: "Get in touch with Seagull Band: Band House address, phone, email, WhatsApp, social channels, media, partnership and general enquiries." },
      { property: "og:title", content: "Contact: Seagull Band" },
      { property: "og:description", content: "Reach the team behind Carnival Calabar's leading band." },
      { property: "og:image", content: img.parade2026Five },
      { name: "twitter:image", content: img.parade2026Five },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://seagullband.org/contact" }],
  }),
  component: Contact,
});

const enquiryTypes = [
  { id: "general", label: "General", icon: HelpCircle, body: "Questions about the band, membership or visits." },
  { id: "media", label: "Media", icon: Newspaper, body: "Press, interviews, accreditation and image requests." },
  { id: "partnership", label: "Partnership", icon: Handshake, body: "Sponsorship, brand collaborations and CSR." },
] as const;

function Contact() {
  const sendMessage = useServerFn(submitContactMessage);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [type, setType] = useState<(typeof enquiryTypes)[number]["id"]>("general");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    setFormError(null);
    setBusy(true);
    try {
      await sendMessage({
        data: {
          enquiry_type: type,
          name: String(fd.get("name") ?? ""),
          email: String(fd.get("email") ?? ""),
          organisation: String(fd.get("org") ?? ""),
          subject: String(fd.get("subject") ?? ""),
          message: String(fd.get("message") ?? ""),
        },
      });
      setSent(true);
      form.reset();
    } catch {
      setFormError("We could not send your message. Please check your details and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <PageShell>
      <PageHeader
        eyebrow="Contact"
        title="Speak with the coast."
        intro="For bookings, media, partnerships and membership enquiries, the Seagull team would love to hear from you."
        image={img.parade2026Five}
      />

      {/* Quick contact cards */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="grid gap-6 md:grid-cols-4">
          {[
            { icon: MapPin, label: "Rehearsals & Meetings", value: "Big Qua Shopping Mall, Opposite U.J. Esuene Stadium, Calabar, Cross River State, Nigeria" },
            { icon: Phone, label: "Telephone", value: "Coming Soon" },
            { icon: Mail, label: "Email", value: "info@seagullband.org" },
            { icon: MessageCircle, label: "WhatsApp", value: "Chat with the band", href: "https://wa.me/2348030000000" },
          ].map((c) => (
            <a
              key={c.label}
              href={c.href || "#"}
              target={c.href?.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group rounded-sm border border-border/60 bg-card p-8 transition hover:border-crimson"
            >
              <div className="grid h-11 w-11 place-items-center rounded-full bg-carnival/10 text-carnival group-hover:bg-crimson group-hover:text-ivory transition">
                <c.icon className="h-4 w-4" />
              </div>
              <div className="mt-6 eyebrow">{c.label}</div>
              <div className="mt-2 text-foreground leading-relaxed">{c.value}</div>
            </a>
          ))}
        </div>
      </section>

      {/* Map + enquiry form */}
      <section className="border-y border-border/60 bg-[color:var(--ivory-deep)]">
        <div className="mx-auto max-w-7xl px-6 py-24 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="eyebrow">Find us</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl text-crimson leading-tight">The Seagull Rehearsal Point.</h2>
            <div className="mt-4 gold-line w-16" />
            <p className="mt-6 text-foreground/75 leading-relaxed max-w-md">
              Our official rehearsals and meetings take place at Big Qua Shopping Mall, directly opposite U.J. Esuene Stadium in Calabar. This is where the band gathers, plans, and prepares for Carnival and year-round projects.
            </p>
            <div className="mt-8 overflow-hidden rounded-sm border border-border/70 shadow-[var(--shadow-elegant)]">
              <iframe
                title="Big Qua Shopping Mall, Calabar"
                src="https://www.google.com/maps?q=Big+Qua+Shopping+Mall,+Calabar,+Cross+River,+Nigeria&output=embed"
                className="w-full h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { icon: Instagram, href: socialLinks.instagram.url, label: "Instagram" },
                { icon: Facebook, href: socialLinks.facebook.url, label: "Facebook" },
                { icon: TikTokIcon, href: socialLinks.tiktok.url, label: "TikTok" },
                { icon: Youtube, href: socialLinks.youtube.url, label: "YouTube" },
                { icon: XIcon, href: socialLinks.x.url, label: "X" },


                { icon: MessageCircle, href: "https://wa.me/2348030000000", label: "WhatsApp" },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-11 w-11 place-items-center rounded-full border border-border text-foreground hover:bg-crimson hover:text-ivory hover:border-crimson transition">
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="eyebrow">Send a message</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl text-crimson leading-tight">How can we help?</h2>
            <div className="mt-4 gold-line w-16" />

            <div className="mt-8 grid grid-cols-3 gap-3">
              {enquiryTypes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setType(t.id)}
                  className={`rounded-sm border p-4 text-left transition ${
                    type === t.id ? "border-crimson bg-crimson text-ivory" : "border-border bg-card text-foreground hover:border-crimson"
                  }`}
                >
                  <t.icon className="h-4 w-4" />
                  <div className="mt-3 text-sm font-medium">{t.label}</div>
                  <div className={`mt-1 text-[11px] leading-snug ${type === t.id ? "text-ivory/80" : "text-foreground/75"}`}>{t.body}</div>
                </button>
              ))}
            </div>

            <form
              onSubmit={onSubmit}
              className="mt-6 bg-card border border-border/60 rounded-sm p-8 md:p-10 space-y-6"
              style={{ boxShadow: "var(--shadow-elegant)" }}
            >
              <div className="grid md:grid-cols-2 gap-6">
                <Field label="Full name" name="name" required />
                <Field label="Email" name="email" type="email" required />
              </div>
              {type !== "general" && (
                <Field label={type === "media" ? "Publication / Outlet" : "Company / Organisation"} name="org" />
              )}
              <Field label="Subject" name="subject" />
              <div>
                <label htmlFor="contact-message" className="eyebrow block mb-2">Message</label>
                <textarea id="contact-message" name="message" required aria-label="Message" rows={5} className="w-full bg-transparent border-b border-border focus:border-carnival outline-none py-3 text-foreground resize-none" />
              </div>
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-3 rounded-full bg-carnival px-8 py-4 text-sm font-medium text-ivory hover:bg-crimson transition disabled:opacity-60"
              >
                {busy ? "Sending" : sent ? "Message sent, thank you" : `Send ${type} enquiry`}
                <Send className="h-4 w-4" />
              </button>
              {sent && (
                <p className="text-sm text-carnival">
                  Thank you. A confirmation email is on its way and our team will reply shortly.
                </p>
              )}
              {formError && <p role="alert" className="text-sm text-crimson">{formError}</p>}
            </form>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="rounded-sm border border-border/70 bg-crimson text-ivory p-10 md:p-14 text-center">
          <div className="eyebrow !text-gold">Newsletter</div>
          <h2 className="mt-4 font-display text-3xl md:text-4xl leading-tight text-balance">
            Stay close to the coast.
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-ivory/80">
            Monthly updates from the studio, dry-run dates, and parade news.
          </p>
          <NewsletterForm tone="dark" source="contact" />
        </div>
      </section>
    </PageShell>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="eyebrow block mb-2">{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        className="w-full bg-transparent border-b border-border focus:border-carnival outline-none py-3 text-foreground"
      />
    </div>
  );
}
