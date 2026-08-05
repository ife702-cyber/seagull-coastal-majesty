import { useEffect, useState } from "react";
import { useSiteSetting, useSiteContent, type CountdownSettings } from "@/lib/site-content";

function parts(target: number, now: number) {
  const diff = Math.max(target - now, 0);
  const s = Math.floor(diff / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    done: diff === 0,
  };
}

/**
 * Live countdown to carnival. Target date and labels are admin editable.
 */
export function CarnivalCountdown({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { data: settings } = useSiteSetting<CountdownSettings>("countdown");
  const { data: milestones } = useSiteContent("milestone");
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!settings) return null;
  const target = new Date(settings.target_date).getTime();
  if (Number.isNaN(target)) return null;
  const t = parts(target, now);

  const onDark = tone === "dark";
  const num = onDark ? "text-ivory" : "text-crimson";
  const lab = onDark ? "text-ivory/60" : "text-muted-foreground";

  const units = [
    { v: t.days, l: "Days" },
    { v: t.hours, l: "Hours" },
    { v: t.minutes, l: "Minutes" },
    { v: t.seconds, l: "Seconds" },
  ];

  return (
    <div>
      <div className={`eyebrow ${onDark ? "!text-gold" : ""}`}>Countdown</div>
      <h2
        className={`mt-4 font-display text-[2rem] sm:text-4xl md:text-5xl leading-[1.08] text-balance ${
          onDark ? "text-ivory" : "text-crimson"
        }`}
      >
        {t.done ? "Carnival is here." : `${settings.label} is coming.`}
      </h2>
      <p className={`mt-3 text-sm ${lab}`}>{settings.sublabel}</p>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {units.map((u) => (
          <div
            key={u.l}
            className={`rounded-2xl border p-5 text-center ${
              onDark ? "border-ivory/20 bg-ivory/5" : "border-border bg-background/60"
            }`}
          >
            <div className={`font-display text-4xl sm:text-5xl tabular-nums ${num}`}>
              {String(u.v).padStart(2, "0")}
            </div>
            <div className={`eyebrow mt-2 ${onDark ? "!text-ivory/60" : ""}`}>{u.l}</div>
          </div>
        ))}
      </div>

      {!!milestones?.length && (
        <ul className="mt-8 space-y-3">
          {milestones.map((m) => (
            <li
              key={m.id}
              className={`flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b pb-3 text-sm ${
                onDark ? "border-ivory/15 text-ivory/80" : "border-border/60 text-muted-foreground"
              }`}
            >
              <span className={`eyebrow ${onDark ? "!text-gold" : "!text-carnival"}`}>
                {m.subtitle || "Milestone"}
              </span>
              <span className={onDark ? "text-ivory" : "text-foreground"}>{m.title}</span>
              {m.body && <span className="basis-full sm:basis-auto">{m.body}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
