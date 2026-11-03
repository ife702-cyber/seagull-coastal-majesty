import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { CountUp } from "@/components/site/CountUp";
import { img } from "@/assets/images";
import { MEMBERSHIP_COUNT, MEMBERSHIP_LABEL } from "@/content/membership";
const { gxPlume: about, parade2026Nine: g3 } = img;
import { Users, Calendar, Star, Palette } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://seagullband.org/about" },
      { title: "About: Seagull Band" },
      { name: "description", content: `The story of Seagull Band at Carnival Calabar. Founded in 2004 by Senator Florence Ita-Giwa, now ${MEMBERSHIP_LABEL} members strong.` },
      { property: "og:title", content: "About Seagull Band" },
      { property: "og:description", content: "One of the largest and most celebrated bands of Carnival Calabar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: g3 },
      { name: "twitter:image", content: g3 },
    ],
    links: [{ rel: "canonical", href: "https://seagullband.org/about" }],
  }),
  component: About,
});

function About() {
  return (
    <PageShell>
      <PageHeader tone="crimson"
        eyebrow="About the band"
        title={`One band. ${MEMBERSHIP_LABEL} members. A living carnival.`}
        intro="Founded in 2004 under the leadership of Senator Florence Ita-Giwa, Seagull Band has grown into one of the largest and most celebrated bands in the Calabar Carnival, renowned for spectacular costumes, energetic performances, and a tradition of excellence."
        image={g3}
      />

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid gap-16 md:grid-cols-12 items-start">
          <div className="md:col-span-5">
            <img src={about} alt="Detail of a Seagull costume" loading="lazy" width={1200} height={1500} className="w-full aspect-[4/5] object-cover rounded-sm" />
          </div>
          <div className="md:col-span-6 md:col-start-7 space-y-6 text-lg leading-relaxed text-foreground/80">
            <div className="eyebrow">Our essence</div>
            <h2 className="font-display text-4xl md:text-5xl text-crimson leading-tight text-balance">
              Creativity, culture, and community, on a scale few can match.
            </h2>
            <p>
              With <em className="not-italic text-carnival">{MEMBERSHIP_LABEL} members</em>, Seagull Band brings craft, choreography, and pageantry together in one of the carnival's most ambitious performances, a living, moving portrait of Cross River State.
            </p>
            <p>
              For the 2026 edition, we carry the theme <em className="not-italic text-carnival">Rethinking Our Collective Destiny</em> to the streets of Calabar, an invitation to imagine, together, what comes next.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-crimson text-ivory">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="eyebrow !text-gold">By the numbers</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-ivory">A legacy in figures.</h2>
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, top: <><CountUp end={MEMBERSHIP_COUNT} grouped />+</>, label: "Members" },
              { icon: Calendar, top: <CountUp end={2004} />, label: "Established" },
              { icon: Star, top: <>4.<CountUp end={7} /></>, label: "Rating" },
              { icon: Palette, top: "Calabar", label: "Home" },
            ].map((s, i) => (
              <div key={i} className="border-l border-gold/40 pl-6">
                <s.icon className="h-5 w-5 text-gold" />
                <div className="mt-4 font-display text-5xl md:text-6xl text-ivory">{s.top}</div>
                <div className="mt-2 eyebrow !text-gold">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PAST THEMES ============ */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="eyebrow">Past Themes</div>
          <h2 className="mt-4 font-display text-4xl md:text-6xl text-crimson leading-[1.05] text-balance">
            A new story, told every year.
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              year: "2026",
              title: "Rethinking Our Collective Destiny",
              tone: "current",
              description:
                "A forward-looking theme focused on shaping the future of Carnival Calabar through culture, innovation, unity, and sustainable tourism.",
            },
            {
              year: "2025",
              title: "Traces of Time",
              tone: "past",
              description:
                "Celebrating the 20th Anniversary of Carnival Calabar by honoring two decades of history, cultural excellence, creativity, and growth.",
            },
            {
              year: "2024",
              title: "Our Shared Prosperity",
              tone: "past",
              description:
                "Emphasizing collective growth, economic development, tourism, and the shared success of the people of Cross River State.",
            },
            {
              year: "2023",
              title: "Season of Sweetness",
              tone: "past",
              description:
                "Celebrating hope, peace, hospitality, resilience, and the joy of experiencing Carnival Calabar together.",
            },
            {
              year: "2022",
              title: "Agro-Industrialisation",
              tone: "past",
              description:
                "Highlighting agriculture, industrial development, innovation, youth empowerment, and economic transformation in Cross River State.",
            },
          ].map((t) => {
            const featured = t.tone === "current";
            return (
              <article
                key={t.year}
                className={`relative rounded-sm border p-8 md:p-10 min-h-[260px] flex flex-col justify-between transition ${
                  featured
                    ? "bg-crimson text-ivory border-crimson"
                    : "bg-ivory text-foreground border-border/70 hover:border-gold"
                }`}
              >
                <div className={`eyebrow ${featured ? "!text-gold" : ""}`}>
                  {featured ? "Current" : "Past"}
                </div>
                <div>
                  <div
                    className={`font-display text-6xl leading-none ${
                      featured ? "text-ivory" : "text-crimson"
                    }`}
                  >
                    {t.year}
                  </div>
                  <div className={`mt-4 h-px w-12 ${featured ? "bg-gold" : "bg-carnival"}`} />
                  <h3
                    className={`mt-4 font-display text-xl leading-snug ${
                      featured ? "text-ivory" : "text-foreground"
                    }`}
                  >
                    {t.title}
                  </h3>
                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      featured ? "text-ivory/80" : "text-foreground/70"
                    }`}
                  >
                    {t.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
