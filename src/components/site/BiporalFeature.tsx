import { Link } from "@tanstack/react-router";
import { ArrowRight, Play } from "lucide-react";
import { biporalMedia } from "@/assets/biporal";

export function BiporalFeature() {
  return (
    <section className="border-y border-border/60 bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 md:py-28">
        <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="eyebrow">What We&apos;ve Been Up To</div>
            <h2 className="mt-4 max-w-3xl font-display text-[2.35rem] leading-[1.02] text-crimson sm:text-5xl md:text-6xl">
              A new stage for the carnival.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-foreground/70 md:text-right">
            Field notes, films and stories from Sea Gull Band beyond the parade route.
          </p>
        </div>

        <Link
          to="/stories/biporal-banana-island"
          className="group grid overflow-hidden border-y border-border/70 py-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-carnival/50 lg:grid-cols-12 lg:gap-12"
        >
          <div className="relative min-h-[31rem] overflow-hidden bg-charcoal sm:min-h-[38rem] lg:col-span-7 lg:min-h-[42rem]">
            <img
              src={biporalMedia.hero}
              alt="Sea Gull Band King and Queen in ceremonial red and gold costumes at BIPORAL"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.025]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-transparent to-transparent" />
            <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-ivory sm:bottom-7 sm:left-7">
              <Play className="h-4 w-4 fill-current" /> Film and story
            </span>
          </div>
          <div className="flex flex-col justify-center py-9 lg:col-span-5 lg:py-12">
            <div className="eyebrow">Banana Island, Lagos · October 2026</div>
            <h3 className="mt-5 font-display text-4xl leading-[1.02] text-crimson sm:text-5xl">
              BIPORAL × SEA GULL BAND
            </h3>
            <p className="mt-5 font-display text-2xl leading-snug text-foreground">
              When the Carnival Came to Banana Island
            </p>
            <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/70">
              A little piece of Calabar came to Banana Island, transforming the evening through music, movement and colour.
            </p>
            <div className="mt-7 grid grid-cols-3 gap-2" aria-hidden>
              {biporalMedia.stage.slice(0, 3).map((image) => (
                <img key={image} src={image} alt="" loading="lazy" decoding="async" className="aspect-square h-full w-full object-cover" />
              ))}
            </div>
            <span className="mt-9 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-carnival">
              Read the story <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}