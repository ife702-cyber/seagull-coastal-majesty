import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Star, Users, Calendar, Palette } from "lucide-react";
import { img } from "@/assets/images";
const { hero, parade, leader, g3 } = img;
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { CountUp } from "@/components/site/CountUp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Seagull Band — Rethinking Our Collective Destiny · Carnival Calabar 2026" },
      { name: "description", content: "Seagull Band brings the 2026 Calabar Carnival theme, Rethinking Our Collective Destiny, to life. Established 2009. 500+ active members. Led by Senator Florence Ita-Giwa." },
      { property: "og:title", content: "Seagull Band — Rethinking Our Collective Destiny" },
      { property: "og:description", content: "One of the leading bands of Carnival Calabar. The 2026 theme, brought to life in crimson and gold." },
    ],
  }),
  component: Home,
});

const stats = [
  { icon: Users, value: 500, suffix: "+", label: "Active Members" },
  { icon: Calendar, value: 2009, suffix: "", label: "Established" },
  { icon: Star, value: 4.7, suffix: "", label: "Rating", decimal: true },
  { icon: Palette, value: 0, suffix: "", label: "Official Colour", static: "Red" },
];

function Home() {
  return (
    <div className="bg-background">
      <Nav />

      {/* HERO */}
      <section className="relative h-screen min-h-[720px] w-full overflow-hidden">
        <img src={hero} alt="Seagull Band performers" className="absolute inset-0 h-full w-full object-cover ken-burns" width={1920} height={1200} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(20,10,10,0.55) 0%, rgba(20,10,10,0.3) 40%, rgba(20,10,10,0.85) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 70% 40%, transparent 30%, rgba(20,10,10,0.5) 80%)" }} />

        <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-24 md:px-16 md:pb-32">
          <div className="mx-auto w-full max-w-7xl reveal">
            <div className="flex items-center gap-4 text-gold">
              <span className="h-px w-16 bg-gold" />
              <span className="eyebrow !text-gold">2026 Calabar Carnival Theme</span>
            </div>
            <h1 className="mt-6 font-display text-[clamp(3rem,10vw,9.5rem)] leading-[0.85] text-ivory text-balance">
              Rethinking Our <br />
              <em className="not-italic text-gold-shimmer">Collective Destiny.</em>
            </h1>
            <div className="mt-8 flex flex-col md:flex-row md:items-end justify-between gap-8">
              <p className="max-w-xl text-lg md:text-xl text-ivory/85 leading-relaxed">
                Join Seagull Band as we bring the 2026 Calabar Carnival theme, <em className="not-italic text-gold">Rethinking Our Collective Destiny</em>, to life through breathtaking costumes, cultural excellence, creativity, and unforgettable performances.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-3 rounded-full bg-carnival px-7 py-4 text-sm font-medium tracking-wide text-ivory transition hover:bg-crimson"
                >
                  Discover the story
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/performances"
                  className="inline-flex items-center gap-3 rounded-full border border-ivory/40 px-7 py-4 text-sm font-medium tracking-wide text-ivory backdrop-blur transition hover:bg-ivory/10"
                >
                  Watch performances
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center text-ivory/60 text-[10px] tracking-[0.4em] uppercase">
          Scroll
          <span className="mt-3 block h-8 w-px bg-ivory/40 animate-pulse" />
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-border/60 bg-ivory">
        <div className="mx-auto max-w-7xl grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-border/60">
          {stats.map((s, i) => (
            <div key={i} className="p-8 md:p-12 group">
              <s.icon className="h-5 w-5 text-carnival" />
              <div className="mt-6 font-display text-5xl md:text-6xl text-crimson">
                {s.static ? s.static : s.decimal ? (
                  <span>4.<CountUp end={7} /></span>
                ) : (
                  <CountUp end={s.value} suffix={s.suffix} />
                )}
              </div>
              <div className="mt-3 eyebrow">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PROLOGUE */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-40">
        <div className="grid gap-16 md:grid-cols-12 md:gap-24 items-center">
          <div className="md:col-span-5">
            <div className="eyebrow">Chapter I · Prologue</div>
            <h2 className="mt-5 font-display text-4xl md:text-6xl text-crimson leading-[1.05] text-balance">
              A band born of the coast, crowned in crimson.
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 space-y-5 text-lg leading-relaxed text-foreground/80">
            <p className="first-letter:font-display first-letter:text-6xl first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-carnival first-letter:leading-none">
              Founded in 2009 under the leadership of <em className="text-carnival not-italic">Senator Florence Ita-Giwa</em>, Seagull Band has grown into one of the largest and most celebrated bands in the Calabar Carnival.
            </p>
            <p>
              With over 500 active members, the band is renowned for spectacular costumes, energetic performances, creativity, and a tradition of excellence that continues to captivate audiences year after year.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 text-carnival hover:text-crimson font-medium">
              Read the full story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* IMAGE STRIP */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <img src={parade} alt="Carnival parade" loading="lazy" className="absolute inset-0 h-full w-full object-cover" width={1600} height={1000} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(20,10,10,0.7) 0%, transparent 50%, rgba(20,10,10,0.6) 100%)" }} />
        <div className="relative z-10 h-full flex items-center px-6 md:px-16">
          <div className="max-w-2xl">
            <div className="eyebrow !text-gold">On the streets of Calabar</div>
            <h2 className="mt-4 font-display text-4xl md:text-6xl text-ivory leading-tight text-balance">
              Africa's Biggest Street Party — and we bring the tide.
            </h2>
          </div>
        </div>
      </section>

      {/* ANNUAL THEMES */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="flex items-end justify-between flex-wrap gap-6">
          <div>
            <div className="eyebrow">Chapter II · Annual Carnival Themes</div>
            <h2 className="mt-4 font-display text-4xl md:text-6xl text-crimson leading-[1.05] text-balance max-w-3xl">
              A new story, told every year.
            </h2>
          </div>
          <p className="max-w-md text-foreground/70 leading-relaxed">
            Each edition of the Calabar Carnival gives Seagull a new theme — a new lens through which to imagine, craft, and perform.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {[
            {
              year: "2026",
              status: "Current",
              title: "Rethinking Our Collective Destiny",
              body: "A bold meditation on unity, imagination, and the future we build together — brought to the streets in crimson, gold, and unmistakable Seagull grandeur.",
              featured: true,
            },
            {
              year: "2025",
              status: "Previous",
              title: "Coastal Majesty",
              body: "An ode to the ocean, the sun on the water, and the pride of Cross River State — the theme that crowned Seagull among the carnival's most elegant bands.",
              featured: false,
            },
          ].map((t) => (
            <article
              key={t.year}
              className={`group relative overflow-hidden rounded-sm border p-8 md:p-10 transition ${
                t.featured
                  ? "bg-crimson text-ivory border-crimson"
                  : "bg-ivory text-foreground border-border/60 hover:border-gold"
              }`}
            >
              <div className={`flex items-center justify-between eyebrow ${t.featured ? "!text-gold" : ""}`}>
                <span>{t.status} theme</span>
                <span>{t.year}</span>
              </div>
              <div className={`mt-8 font-display text-6xl md:text-7xl leading-none ${t.featured ? "text-ivory" : "text-crimson"}`}>
                {t.year}
              </div>
              <div className={`mt-4 h-px w-16 ${t.featured ? "bg-gold" : "bg-carnival"}`} />
              <h3 className={`mt-6 font-display text-2xl md:text-3xl leading-tight ${t.featured ? "text-ivory" : "text-foreground"}`}>
                {t.title}
              </h3>
              <p className={`mt-4 leading-relaxed ${t.featured ? "text-ivory/85" : "text-foreground/75"}`}>
                {t.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* LEADERSHIP TEASER */}

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid gap-12 md:grid-cols-12 items-center">
          <div className="md:col-span-5 relative">
            <div className="absolute -inset-4 rounded-sm bg-gradient-to-br from-gold/30 to-carnival/20 blur-2xl" />
            <img src={leader} alt="Senator Florence Ita-Giwa" loading="lazy" width={1200} height={1500} className="relative w-full aspect-[4/5] object-cover rounded-sm shadow-elegant" style={{ boxShadow: "var(--shadow-elegant)" }} />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <div className="eyebrow">Leadership</div>
            <h2 className="mt-4 font-display text-4xl md:text-6xl text-crimson leading-[1.05] text-balance">
              Senator Florence Ita-Giwa.
            </h2>
            <div className="mt-4 gold-line w-24" />
            <p className="mt-6 text-lg leading-relaxed text-foreground/80">
              Under her stewardship, Seagull Band has grown into a symbol of grace, power and cultural pride — carrying the coastal spirit of Cross River State to the world stage.
            </p>
            <Link to="/leadership" className="mt-8 inline-flex items-center gap-3 rounded-full border border-crimson/30 px-6 py-3 text-sm font-medium text-crimson hover:bg-crimson hover:text-ivory transition">
              Meet the leadership <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <img src={g3} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-crimson/85 mix-blend-multiply" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, var(--crimson) 0%, transparent 60%)" }} />
        <div className="relative mx-auto max-w-5xl px-6 py-28 md:py-40 text-center">
          <div className="eyebrow !text-gold">Join the tide</div>
          <h2 className="mt-6 font-display text-5xl md:text-7xl text-ivory leading-[1] text-balance">
            Come feel the coastal pulse of Carnival Calabar.
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to="/gallery" className="inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-medium text-crimson hover:bg-ivory transition">
              View the gallery <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-3 rounded-full border border-ivory/50 px-8 py-4 text-sm font-medium text-ivory hover:bg-ivory/10 transition">
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
