import { Link } from "@tanstack/react-router";
import { PhotoStack } from "@/components/site/PhotoStack";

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

/** Membership copy remains intact alongside the full original-photo deck. */
export function MembershipJourney() {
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

        <div className="mt-14 grid items-start gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-20">
          <div className="min-w-0 lg:sticky lg:top-28 lg:col-start-2 lg:row-start-1">
            <PhotoStack />
          </div>
          <ol className="min-w-0 space-y-7 lg:col-start-1 lg:row-start-1">
          {steps.map((s) => (
            <li key={s.n}>
              <h3 className="font-display text-2xl text-foreground leading-snug text-balance">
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
      </div>
    </section>
  );
}
