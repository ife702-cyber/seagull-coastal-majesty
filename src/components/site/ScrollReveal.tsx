import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/**
 * Site-wide scroll reveal. Sections below the first screen rise gently into
 * view. Content is only hidden once JS runs and motion is allowed, so pages
 * stay fully readable without JS or with reduced motion.
 */
export function ScrollReveal() {
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("main section:not(:first-of-type) > div, [data-reveal]"),
    ).filter((el) => el.getBoundingClientRect().top > window.innerHeight);

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("sr-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    targets.forEach((el) => {
      el.classList.add("sr");
      io.observe(el);
    });
    return () => {
      io.disconnect();
      targets.forEach((el) => el.classList.remove("sr", "sr-in"));
    };
  }, [path]);

  return null;
}
