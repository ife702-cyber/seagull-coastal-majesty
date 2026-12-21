import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { carnivalOriginals } from "@/assets/carnival-originals";
import { MEMBERSHIP_LABEL } from "@/content/membership";
const leader = img.gxGala;
const portraits = [carnivalOriginals.dance, carnivalOriginals.greeting, carnivalOriginals.leadershipGroup];
import { Quote } from "lucide-react";

export const Route = createFileRoute("/leadership")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://seagullband.org/leadership" },
      { title: "Leadership, Senator Florence Ita-Giwa" },
      { name: "description", content: "Seagull Band is led by Senator Florence Ita-Giwa, whose vision has shaped its identity and success." },
      { property: "og:title", content: "Leadership: Seagull Band" },
      { property: "og:description", content: "Meet the leader behind Coastal Majesty." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://seagullband.org/leadership" }],
  }),
  component: Leadership,
});

function Leadership() {
  return (
    <PageShell>
      <section className="relative pt-32 md:pt-40 pb-20 bg-ivory-deep" style={{ background: "var(--gradient-ivory)" }}>
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-12 gap-12 md:gap-16 items-center">
          <div className="md:col-span-6 order-2 md:order-1">
            <div className="eyebrow">Leadership</div>
            <h1 className="mt-4 font-display text-5xl md:text-7xl text-crimson leading-[0.95] text-balance">
              Senator <em className="not-italic text-carnival">Florence <br/> Ita-Giwa.</em>
            </h1>
            <div className="mt-6 gold-line w-32" />
            <p className="mt-8 text-lg md:text-xl leading-relaxed text-foreground/80 max-w-xl">
              The visionary at the heart of Seagull Band. Her leadership has played a defining role in shaping the band's identity, cultural depth, and enduring success at Carnival Calabar.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6 max-w-md">
              <div>
                <div className="font-display text-4xl text-crimson">20+</div>
                <div className="eyebrow mt-1">Years leading</div>
              </div>
              <div>
                <div className="font-display text-4xl text-crimson">{MEMBERSHIP_LABEL}</div>
                <div className="eyebrow mt-1">Members</div>
              </div>
              <div>
                <div className="font-display text-4xl text-crimson">5</div>
                <div className="eyebrow mt-1">Major awards</div>
              </div>
            </div>
          </div>
          <div className="md:col-span-6 order-1 md:order-2 relative">
            <div className="absolute -inset-6 bg-gradient-to-br from-gold/30 via-transparent to-carnival/20 blur-2xl" />
            <img
              src={leader}
              alt="Senator Florence Ita-Giwa in ceremonial headdress with band members"
              width={1600}
              height={1068}
              className="relative w-full max-w-md mx-auto aspect-[3/5] object-cover object-[52%_center] rounded-sm"
              style={{ boxShadow: "var(--shadow-elegant)" }}
            />
            <div className="absolute -bottom-6 left-6 md:left-16 bg-crimson text-ivory px-6 py-4 rounded-sm">
              <div className="eyebrow !text-gold">Band Leader</div>
              <div className="font-display text-xl mt-1">Senator F. Ita-Giwa</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory-deep" style={{ background: "var(--gradient-ivory)" }}>
        <div className="mx-auto max-w-7xl px-6 pb-24 md:pb-32">
          <div className="eyebrow">Portraits</div>
          <h2 className="mt-3 font-display text-3xl md:text-5xl text-crimson">
            A life in <em className="not-italic text-carnival">colour.</em>
          </h2>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 md:max-w-4xl">
            {portraits.map((p) => (
              <figure key={p.src} className="group overflow-hidden rounded-sm" style={{ boxShadow: "var(--shadow-elegant)" }}>
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  width={p.width}
                  height={p.height}
                  className="w-full aspect-[3/4] object-cover object-[52%_center] transition-transform duration-700 group-hover:scale-105"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>



      <section className="bg-crimson text-ivory">
        <div className="mx-auto max-w-4xl px-6 py-28 md:py-36 text-center">
          <Quote className="mx-auto h-10 w-10 text-gold" />
          <p className="mt-8 font-display text-3xl md:text-5xl leading-tight text-ivory text-balance">
            "Carnival is our stage, and the coast is our story. Every crimson feather carries the pride of Cross River."
          </p>
          <div className="mt-10 eyebrow !text-gold">Senator Florence Ita-Giwa</div>
        </div>
      </section>
    </PageShell>
  );
}
