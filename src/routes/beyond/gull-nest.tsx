import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { Scissors, Boxes, Video, Glasses, GraduationCap, Star, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/beyond/gull-nest")({
  head: () => ({
    meta: [
      { property: "og:url", content: "https://seagullband.org/beyond/gull-nest" },
      { title: "The Gull Nest Creative Incubator, Beyond December" },
      { name: "description", content: "A youth-led incubator for costume design, float building, digital storytelling and AR/VR, mentored by Seagull's masters." },
      { property: "og:title", content: "The Gull Nest Creative Incubator" },
      { property: "og:description", content: "Costume, floats, digital storytelling, AR/VR and youth mentorship." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: img.parade2026Three },
      { name: "twitter:image", content: img.parade2026Three },
    ],
    links: [{ rel: "canonical", href: "https://seagullband.org/beyond/gull-nest" }],
  }),
  component: GullNest,
});

const tracks = [
  { icon: Scissors, title: "Costume Design", body: "From sketch to feather, pattern-making, beading and construction under the Seagull studio." },
  { icon: Boxes, title: "Float Building", body: "Engineering, sculpture and finish for the parade's largest moving pieces." },
  { icon: Video, title: "Digital Storytelling", body: "Editorial photography, documentary film and social craft for the next generation of audiences." },
  { icon: Glasses, title: "AR / VR Projects", body: "Immersive experiences that let audiences step inside the costume and onto the road." },
  { icon: GraduationCap, title: "Youth Mentorship", body: "One-to-one guidance pairing 14–24 year-olds with practicing masters." },
];

const mentors = [
  { name: "Mama Ekaette", role: "Master Feather-Worker", years: "22 years with Seagull" },
  { name: "Efe Bassey", role: "Lead Choreographer", years: "Carnival Calabar '18–'25" },
  { name: "Jude Okon", role: "Float Engineer", years: "Structural design & mechatronics" },
  { name: "Ada Nkoyo", role: "Creative Technologist", years: "AR / VR & digital studio" },
];

const stories = [
  { name: "Blessing, 19", body: "Started as a beader in 2023. Now co-designs a frontline costume section for 2026." },
  { name: "Michael, 22", body: "Documentary short from Gull Nest premiered at Lagos Film Festival." },
  { name: "Grace, 17", body: "Won a national design prize for her feather-work sketchbook." },
];

function GullNest() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Beyond December · Incubator"
        title="Where the next carnival is being made."
        intro="The Gull Nest is a year-round incubator for young Cross River creatives, costume, floats, film, AR/VR and mentorship, run inside the working Seagull studio."
        image={img.parade2026Three}
      />

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="eyebrow">Five tracks</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-crimson leading-tight text-balance">Craft, story and technology under one roof.</h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tracks.map((t) => (
            <article key={t.title} className="group rounded-sm border border-border/70 bg-[color:var(--ivory-deep)] p-8 hover:border-carnival transition">
              <t.icon className="h-7 w-7 text-carnival" />
              <h3 className="mt-5 font-display text-2xl text-crimson">{t.title}</h3>
              <p className="mt-3 text-sm text-foreground/75 leading-relaxed">{t.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[color:var(--ivory-deep)] border-y border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="eyebrow">Mentor profiles</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-crimson leading-tight">The masters in the room.</h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {mentors.map((m) => (
              <article key={m.name} className="rounded-sm border border-border/70 bg-white p-8">
                <div className="aspect-square rounded-sm bg-gradient-to-br from-crimson/10 to-gold/20 mb-6 grid place-items-center">
                  <span className="font-display text-5xl text-crimson">{m.name.charAt(0)}</span>
                </div>
                <h3 className="font-display text-xl text-crimson">{m.name}</h3>
                <div className="mt-1 text-sm text-carnival">{m.role}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.2em] text-foreground/75">{m.years}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="eyebrow">Success stories</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-crimson leading-tight">Three names. Many more to come.</h2>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {stories.map((s) => (
            <article key={s.name} className="relative rounded-sm border-l-2 border-carnival bg-[color:var(--ivory-deep)] p-8">
              <Star className="h-5 w-5 text-gold" />
              <p className="mt-4 font-display text-xl text-crimson leading-tight">"{s.body}"</p>
              <div className="mt-6 text-xs uppercase tracking-[0.2em] text-foreground/75">{s.name}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden">
        <img src={img.g4} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-crimson/85 mix-blend-multiply" />
        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center">
          <h2 className="font-display text-4xl md:text-5xl text-ivory">Nest an emerging artist.</h2>
          <p className="mt-6 text-ivory/85">A single sponsorship funds one young creative for a full year in the incubator.</p>
          <Link to="/sponsorship" className="mt-10 inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-medium text-crimson hover:bg-ivory transition">Sponsor a nest <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </PageShell>
  );
}
