import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { CountUp } from "@/components/site/CountUp";
import { img } from "@/assets/images";
const { about, g3 } = img;
import { Users, Calendar, Star, Palette } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://seagullband.org/about" },
      { title: "About: Seagull Band" },
      { name: "description", content: "Founded in 2004 under Senator Florence Ita-Giwa. 500+ active members. The story of Seagull Band at Carnival Calabar, bringing the 2026 theme, Rethinking Our Collective Destiny, to life." },
      { property: "og:title", content: "About Seagull Band" },
      { property: "og:description", content: "One of the largest and most celebrated bands of Carnival Calabar." },
    ],
    links: [{ rel: "canonical", href: "https://seagullband.org/about" }],
  }),
  component: About,
});

function About() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="About the band"
        title="One band. 500 souls. A living carnival."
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
              With over <em className="not-italic text-carnival">500 active members</em>, Seagull Band brings craft, choreography, and pageantry together in one of the carnival's most ambitious performances, a living, moving portrait of Cross River State.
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
              { icon: Users, top: <><CountUp end={500} />+</>, label: "Active Members" },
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
    </PageShell>
  );
}
