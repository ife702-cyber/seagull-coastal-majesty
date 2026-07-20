import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { img } from "@/assets/images";
const g2 = img.g2;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Seagull Band" },
      { name: "description", content: "Get in touch with Seagull Band — Carnival Calabar, Cross River State, Nigeria." },
      { property: "og:title", content: "Contact — Seagull Band" },
      { property: "og:description", content: "Reach the team behind Coastal Majesty." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <PageShell>
      <PageHeader
        eyebrow="Contact"
        title="Speak with the coast."
        intro="For bookings, media, partnerships and membership enquiries — we would love to hear from you."
        image={g2}
      />

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-12 md:gap-20">
          <div className="md:col-span-5 space-y-10">
            <div>
              <div className="eyebrow">Reach us</div>
              <h2 className="mt-3 font-display text-3xl md:text-4xl text-crimson">Correspondence.</h2>
              <div className="mt-4 gold-line w-16" />
            </div>

            {[
              { icon: MapPin, label: "Headquarters", value: "Calabar, Cross River State, Nigeria" },
              { icon: Mail, label: "Email", value: "hello@seagullband.ng" },
              { icon: Phone, label: "Telephone", value: "+234 (0) 000 000 000" },
            ].map((c, i) => (
              <div key={i} className="flex gap-5">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-carnival/10 text-carnival">
                  <c.icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="eyebrow">{c.label}</div>
                  <div className="mt-1 text-lg text-foreground">{c.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="md:col-span-7">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="bg-card border border-border/60 rounded-sm p-8 md:p-12 space-y-6"
              style={{ boxShadow: "var(--shadow-elegant)" }}
            >
              <div className="grid md:grid-cols-2 gap-6">
                <Field label="Full name" name="name" />
                <Field label="Email" name="email" type="email" />
              </div>
              <Field label="Subject" name="subject" />
              <div>
                <label className="eyebrow block mb-2">Message</label>
                <textarea rows={5} className="w-full bg-transparent border-b border-border focus:border-carnival outline-none py-3 text-foreground resize-none" />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-3 rounded-full bg-carnival px-8 py-4 text-sm font-medium text-ivory hover:bg-crimson transition"
              >
                {sent ? "Message sent — thank you" : "Send message"}
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label className="eyebrow block mb-2">{label}</label>
      <input
        name={name}
        type={type}
        className="w-full bg-transparent border-b border-border focus:border-carnival outline-none py-3 text-foreground"
      />
    </div>
  );
}
