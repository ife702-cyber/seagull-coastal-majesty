import { Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import { nextStepIndex } from "./step-deck";
import { MEMBERSHIP_LABEL } from "@/content/membership";

const steps = [
  {
    n: "01",
    title: "Learn About Seagull",
    body: "Understand who we are, our themes, and what a Seagull season looks like before you commit.",
    href: "/about",
    label: "About the band",
  },
  {
    n: "02",
    title: "Choose Membership Category",
    body: "Souvenir or Standard membership, as a dancer, designer, volunteer, diaspora member or supporter.",
    href: "#memberships",
    label: "Compare memberships",
  },
  {
    n: "03",
    title: "Register",
    body: "Complete the registration form with your details, costume size and emergency contact.",
    href: "#register",
    label: "Go to the form",
  },
  {
    n: "04",
    title: "Confirmation",
    body: "You receive on-screen confirmation, and our registration team reviews and confirms your place.",
  },
  {
    n: "05",
    title: "Prepare for Carnival",
    body: "Get the season briefing: the theme, the schedule, what to bring and how the band is organised.",
  },
  {
    n: "06",
    title: "Attend Rehearsals",
    body: "Join choreography and formation rehearsals in Calabar in the weeks before the parade.",
  },
  {
    n: "07",
    title: "Costume Collection",
    body: "Collect your costume, fit it with the wardrobe team, and complete your final checks.",
  },
  {
    n: "08",
    title: "Carnival Experience",
    body: `Take the road with ${MEMBERSHIP_LABEL} members on the biggest street party in Africa.`,
    href: "/carnival-experience",
    label: "See the experience",
  },
];

/** The original eight registration steps become the actual cards in the deck. */
export function MembershipJourney() {
  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState<"idle" | "out" | "back">("idle");
  const [direction, setDirection] = useState(1);
  const stage = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const reducedMotion = useReducedMotion();
  const cycle = (side = 1) => {
    if (phase !== "idle") return;
    if (reducedMotion) {
      setActive((current) => nextStepIndex(current, steps.length));
      return;
    }
    setDirection(side);
    setPhase("out");
  };
  return (
    <section className="overflow-hidden border-b border-border/60">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="max-w-2xl">
          <div className="eyebrow">Your membership journey</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-crimson leading-tight text-balance">
            Eight steps from curious to on the road.
          </h2>
          <p className="mt-4 text-foreground/70">
            Registration is step three. Here is everything that happens before and after it.
          </p>
        </div>

        <div className="journey-deck-wrap mt-14 md:mt-20">
          <div className="journey-deck" ref={stage}>
          {steps.map((s, index) => {
            const depth = (index - active + steps.length) % steps.length;
            const front = depth === 0;
            const outgoing = front && phase !== "idle";
            return (
            <motion.article key={s.n}
              className="journey-card"
              aria-hidden={!front} inert={!front}
              aria-label={`Step ${s.n}: ${s.title}`}
              style={{ zIndex: front && phase === "back" ? 0 : steps.length - depth }}
              initial={false}
              animate={{
                x: outgoing ? phase === "out" ? direction * (stage.current?.clientWidth ?? 680) * 1.05 : 14 : depth * 2,
                y: outgoing ? phase === "out" ? -40 : 28 : depth * 4,
                rotate: outgoing ? phase === "out" ? direction * 9 : -2 : depth === 0 ? 0 : depth % 2 ? -1.8 : 1.5,
                scale: outgoing && phase === "back" ? 0.965 : 1 - depth * 0.005,
              }}
              transition={{ duration: reducedMotion ? 0 : phase === "out" ? 0.32 : 0.4, ease: [0.22, 0.7, 0.25, 1] }}
              onAnimationComplete={() => {
                if (!front) return;
                if (phase === "out") setPhase("back");
                if (phase === "back") {
                  setActive((current) => nextStepIndex(current, steps.length));
                  setPhase("idle");
                }
              }}
              drag={front && phase === "idle" ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }} dragElastic={0.35} dragMomentum={false}
              onDragStart={() => { dragged.current = true; }}
              onDragEnd={(_, info) => {
                if (Math.abs(info.offset.x) > 35 || Math.abs(info.velocity.x) > 250) cycle(info.offset.x < 0 ? -1 : 1);
                window.setTimeout(() => { dragged.current = false; }, 0);
              }}
            >
              <Button type="button" variant="ghost" className="journey-card-trigger"
                tabIndex={front ? 0 : -1}
                aria-label={`Next registration step, currently ${s.n} of 08`}
                onClick={() => { if (!dragged.current) cycle(); }} />
              <div className="journey-card-content">
              <div className="mb-8 flex items-center justify-between gap-4 text-crimson">
                <span className="font-display text-5xl md:text-6xl">{s.n}</span>
                <span className="text-xs uppercase tracking-widest">Seagull Band</span>
              </div>
              <h3 className="font-display text-3xl md:text-4xl text-foreground leading-snug text-balance">
                {s.title}
              </h3>
              <p className="mt-5 max-w-xl text-base md:text-lg leading-relaxed text-muted-foreground">{s.body}</p>
              {s.href &&
                (s.href.startsWith("#") ? (
                  <a
                    href={s.href}
                    onPointerDown={(event) => event.stopPropagation()}
                    className="journey-card-link mt-8 inline-block text-sm text-crimson underline-offset-4 hover:underline"
                  >
                    {s.label}
                  </a>
                ) : (
                  <Link
                    to={s.href}
                    onPointerDown={(event) => event.stopPropagation()}
                    className="journey-card-link mt-8 inline-block text-sm text-crimson underline-offset-4 hover:underline"
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            </motion.article>
          ); })}
          </div>
          <p aria-live="polite" aria-atomic="true" className="mt-12 text-center text-xs tabular-nums text-muted-foreground">
            {steps[active]?.n} / 08
          </p>
        </div>
      </div>
    </section>
  );
}
