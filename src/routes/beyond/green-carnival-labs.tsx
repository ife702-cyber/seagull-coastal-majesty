import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site/PageShell";
import { img } from "@/assets/images";
import { Leaf, Recycle, TreePine, Wind, FileDown, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/beyond/green-carnival-labs")({
  head: () => ({
    meta: [
      { title: "Green Carnival Labs — Beyond December" },
      { name: "description", content: "Seagull's sustainability initiative — recycled materials, tree planting, and measurable environmental impact for Carnival Calabar." },
      { property: "og:title", content: "Green Carnival Labs" },
      { property: "og:description", content: "Sustainability, recycling, tree planting and annual impact reports." },
      { property: "og:image", content: img.g1 },
      { name: "twitter:image", content: img.g1 },
    ],
  }),
  component: Green,
});

function TreeCounter() {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const target = 12480;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        const start = performance.now();
        const dur = 1800;
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          setN(Math.floor(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-7xl md:text-9xl text-crimson tabular-nums">{n.toLocaleString()}</div>
      <div className="mt-3 eyebrow">Trees planted along the coast · since 2021</div>
    </div>
  );
}

const initiatives = [
  { icon: Recycle, title: "Recycled Costumes", body: "Feathers, fabrics and framing salvaged and re-woven into new season pieces — closing the loop on carnival waste." },
  { icon: Leaf, title: "Bio-Materials Lab", body: "R&D with local suppliers on plant-based sequins, natural dyes and compostable structural elements." },
  { icon: TreePine, title: "Coastal Reforestation", body: "Mangrove and native tree planting along the Cross River estuary — one tree for every costume made." },
  { icon: Wind, title: "Low-Carbon Parade", body: "Solar-charged float lighting, generator phase-out plan, and route logistics designed to cut emissions year on year." },
];

const stats = [
  { k: "68%", v: "Costume materials recycled or bio-based (2025)" },
  { k: "42%", v: "Reduction in parade generator hours (vs 2022)" },
  { k: "9.2 t", v: "Textile waste diverted from landfill in 2025" },
  { k: "1,860", v: "Community tree stewards trained" },
];

const reports = [
  { year: "2025", label: "Sustainability Report" },
  { year: "2024", label: "Sustainability Report" },
  { year: "2023", label: "Sustainability Report" },
];

function Green() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Beyond December · Sustainability"
        title="A greener carnival, made on the coast."
        intro="Green Carnival Labs is Seagull's sustainability programme — recycled materials, bio-innovation, tree planting and a measurable path to a low-carbon parade."
        image={img.g1}
      />

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="eyebrow">Initiatives</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-crimson leading-tight text-balance">Four labs. One coastline to protect.</h2>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {initiatives.map((i) => (
            <article key={i.title} className="rounded-sm border border-border/70 bg-[color:var(--ivory-deep)] p-10 hover:border-carnival transition">
              <i.icon className="h-7 w-7 text-carnival" />
              <h3 className="mt-6 font-display text-3xl text-crimson">{i.title}</h3>
              <p className="mt-4 text-foreground/75 leading-relaxed">{i.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-crimson text-ivory">
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 grid gap-16 lg:grid-cols-2 items-center">
          <div>
            <div className="eyebrow !text-gold">Impact</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight">Numbers we're willing to publish.</h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {stats.map((s) => (
                <div key={s.k}>
                  <div className="font-display text-5xl text-gold">{s.k}</div>
                  <div className="mt-2 text-sm text-ivory/75 leading-relaxed">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-sm border border-gold/30 bg-white/5 backdrop-blur px-6 py-16">
            <TreeCounter />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="eyebrow">Annual reports</div>
          <h2 className="mt-4 font-display text-4xl md:text-5xl text-crimson leading-tight">Read the receipts.</h2>
          <p className="mt-6 text-foreground/75 leading-relaxed">Every year we publish a full sustainability report — methodology, wins and the honest gaps.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reports.map((r) => (
            <a key={r.year} href="#" className="group flex items-center justify-between rounded-sm border border-border/70 bg-white p-8 hover:border-carnival transition">
              <div>
                <div className="font-display text-4xl text-crimson">{r.year}</div>
                <div className="mt-1 text-sm text-foreground/70">{r.label}</div>
              </div>
              <FileDown className="h-6 w-6 text-carnival group-hover:translate-y-0.5 transition" />
            </a>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap gap-4">
          <Link to="/sponsorship" className="inline-flex items-center gap-3 rounded-full bg-crimson px-7 py-3 text-sm text-ivory hover:bg-carnival transition">Fund a lab <ArrowRight className="h-4 w-4" /></Link>
          <Link to="/beyond-december" className="inline-flex items-center gap-3 rounded-full border border-crimson/40 px-7 py-3 text-sm text-crimson hover:bg-crimson hover:text-ivory transition">All programmes</Link>
        </div>
      </section>
    </PageShell>
  );
}
