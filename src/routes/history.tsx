import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
const history = img.hero;

export const Route = createFileRoute("/history")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://seagullband.org/history" },
      { title: "History: Seagull Band" },
      { name: "description", content: "From 2004 to today, the timeline of Seagull Band, from founding to award-winning performances at Carnival Calabar." },
      { property: "og:title", content: "History of Seagull Band" },
      { property: "og:description", content: "A timeline of milestones from 2004 to today." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: history },
      { name: "twitter:image", content: history },
    ],
    links: [{ rel: "canonical", href: "https://seagullband.org/history" }],
  }),
  component: History,
});

const timeline = [
  { year: "2004", title: "Band Founded", body: "Seagull Band is founded in Calabar, laying the foundation for a new force in Carnival Calabar." },
  { year: "2020", title: "Seagull Excellence", body: "A defining year of artistic recognition, the band's craft is honoured on the Carnival stage." },
  { year: "2021", title: "Elegant Performance Award", body: "Grace and precision earn Seagull the Elegant Performance distinction." },
  { year: "2022", title: "Grace and Power Award", body: "A landmark performance blends refinement with raw energy, a signature Seagull moment." },
  { year: "2023", title: "Coastal Majesty Award", body: "The theme becomes a title. Seagull is crowned for its embodiment of Coastal Majesty." },
  { year: "Recent", title: "Overall Second Place", body: "Seagull secures Overall Second Place at Carnival Calabar, cementing its status among Africa's finest." },
];

function History() {
  return (
    <PageShell>
      <PageHeader tone="crimson"
        eyebrow="Our story · 2004, Today"
        title="Twenty-two years of coastal glory."
        intro="A living timeline of a band that turned a coastal metaphor into carnival royalty."
        image={history}
      />

      <section className="mx-auto max-w-5xl px-6 py-24 md:py-32">
        <div className="relative">
          {/* vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold to-transparent" />

          <div className="space-y-16 md:space-y-24">
            {timeline.map((t, i) => (
              <div key={i} className={`relative grid md:grid-cols-2 gap-8 md:gap-16 ${i % 2 ? "" : "md:[&>*:first-child]:order-2"}`}>
                <div className={`pl-12 md:pl-0 ${i % 2 ? "md:text-right md:pr-16" : "md:pl-16"}`}>
                  <div className="eyebrow">Milestone {String(i + 1).padStart(2, "0")}</div>
                  <div className="mt-2 font-display text-6xl md:text-7xl text-crimson leading-none">{t.year}</div>
                  <h3 className={`mt-4 font-display text-2xl md:text-3xl text-foreground`}>{t.title}</h3>
                  <p className="mt-3 text-foreground/70 leading-relaxed max-w-md md:ml-auto">{t.body}</p>
                </div>
                <div />
                {/* dot */}
                <span className="absolute left-4 md:left-1/2 top-2 -translate-x-1/2 grid h-5 w-5 place-items-center rounded-full bg-carnival ring-4 ring-ivory">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
