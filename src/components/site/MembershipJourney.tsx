import { Link } from "@tanstack/react-router";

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
    body: "Take the road with 5,000+ members on the biggest street party in Africa.",
    href: "/carnival-experience",
    label: "See the experience",
  },
];

/**
 * Visual eight step timeline that frames the registration form as one stage of
 * a guided membership journey.
 */
export function MembershipJourney() {
  return (
    <section className="border-b border-border/60">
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

        <ol className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.n} className="relative">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-crimson font-display text-base text-ivory">
                  {s.n}
                </span>
                <span
                  aria-hidden
                  className={`h-px flex-1 bg-border ${i === steps.length - 1 ? "opacity-0" : ""}`}
                />
              </div>
              <h3 className="mt-5 font-display text-2xl text-foreground leading-snug text-balance">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              {s.href &&
                (s.href.startsWith("#") ? (
                  <a
                    href={s.href}
                    className="mt-4 inline-block text-sm text-crimson underline-offset-4 hover:underline"
                  >
                    {s.label}
                  </a>
                ) : (
                  <Link
                    to={s.href}
                    className="mt-4 inline-block text-sm text-crimson underline-offset-4 hover:underline"
                  >
                    {s.label}
                  </Link>
                ))}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
