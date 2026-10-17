import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SeagullLogo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { SiteSearch } from "./SiteSearch";
import { VOTING_LINK_PROPS } from "@/content/voting";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/carnival-experience", label: "Carnival Experience" },
  { to: "/beyond-december", label: "Beyond December" },
  { to: "/gallery", label: "Gallery" },
  { to: "/join", label: "Join the Band" },
  { to: "/vote", label: "Vote Seagull" },
  { to: "/sponsorship", label: "Sponsorship" },
  { to: "/shop", label: "Shop" },
  { to: "/news", label: "News" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ivory/85 backdrop-blur-md border-b border-border/60"
          : "bg-transparent"
      }`}
      style={scrolled ? undefined : { background: "linear-gradient(180deg, rgba(15,30,45,0.4), transparent)" }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:gap-6 sm:px-6 sm:py-4 lg:py-5">
        <Link to="/" className="group flex min-w-0 items-center gap-3">
          <SeagullLogo tone={scrolled ? "dark" : "light"} />
        </Link>

        <nav className="hidden xl:flex items-center gap-6">
          {links.map((l) => (
            l.to === "/vote" ? (
              <a key={l.to} {...VOTING_LINK_PROPS} className={`relative text-[13px] tracking-wide transition-colors ${scrolled ? "text-foreground/80 hover:text-crimson" : "text-ivory/85 hover:text-ivory"}`}>VOTE</a>
            ) : (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className={`relative text-[13px] tracking-wide transition-colors ${
                scrolled ? "text-foreground/80 hover:text-crimson" : "text-ivory/85 hover:text-ivory"
              }`}
              activeProps={{ className: scrolled ? "!text-carnival font-medium" : "!text-gold font-medium" }}
            >
              {l.label}
            </Link>
            )
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SiteSearch tone={scrolled ? "dark" : "light"} />
          <ThemeToggle tone={scrolled ? "dark" : "light"} />
          <button
            onClick={() => setOpen((v) => !v)}
            className={`xl:hidden grid h-10 w-10 place-items-center rounded-full border ${
              scrolled ? "border-border text-crimson" : "border-ivory/40 text-ivory"
            }`}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>


      {open && (
        <div className="xl:hidden bg-ivory border-t border-border max-h-[80vh] overflow-y-auto">
          <nav className="flex flex-col p-6 gap-1">
            {links.map((l) => (
              l.to === "/vote" ? (
                <a key={l.to} {...VOTING_LINK_PROPS} onClick={() => setOpen(false)} className="py-3 px-2 font-display text-xl text-foreground border-b border-border/50">VOTE</a>
              ) : (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: l.to === "/" }}
                className="py-3 px-2 font-display text-xl text-foreground border-b border-border/50"
                activeProps={{ className: "!text-carnival" }}
              >
                {l.label}
              </Link>
              )
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
