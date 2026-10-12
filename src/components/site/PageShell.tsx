import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { CarnivalRibbon } from "./CarnivalRibbon";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Nav />
      <main>{children}</main>
      <CarnivalRibbon flip className="-mb-px" />
      <Footer />
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  intro,
  image,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={image} alt="" className="h-full w-full object-cover ken-burns" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(15,30,45,0.75) 0%, rgba(15,30,45,0.5) 40%, var(--background) 100%)" }} />
      </div>
      <div className="relative mx-auto max-w-7xl px-6 pt-40 pb-24 md:pt-48 md:pb-32">
        <div className="max-w-3xl reveal">
          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-gold" />
            <span className="eyebrow !text-gold">{eyebrow}</span>
          </div>
          <h1 className="mt-6 font-display text-5xl md:text-7xl lg:text-8xl text-ivory leading-[0.95] text-balance">
            {title}
          </h1>
          {intro && (
            <p className="mt-8 max-w-2xl text-lg text-ivory/85 leading-relaxed">{intro}</p>
          )}
        </div>
      </div>
      <CarnivalRibbon className="absolute inset-x-0 -bottom-px" />
    </section>
  );
}
