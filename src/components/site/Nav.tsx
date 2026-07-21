import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SeagullLogo } from "./Logo";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/history", label: "History" },
  { to: "/leadership", label: "Leadership" },
  { to: "/awards", label: "Awards" },
  { to: "/gallery", label: "Gallery" },
  { to: "/performances", label: "Performances" },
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
      style={scrolled ? undefined : { background: "linear-gradient(180deg, rgba(20,10,10,0.35), transparent)" }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:py-5">
        <Link to="/" className="group flex items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold/60 bg-crimson text-ivory font-display text-lg">
            S
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className={`font-display text-lg tracking-wide ${scrolled ? "text-crimson" : "text-ivory"}`}>
              Seagull Band
            </span>
            <span className={`text-[10px] uppercase tracking-[0.28em] ${scrolled ? "text-muted-foreground" : "text-gold-soft"}`}>
              Coastal Majesty · Est. 2009
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className={`relative text-sm tracking-wide transition-colors ${
                scrolled ? "text-foreground/80 hover:text-crimson" : "text-ivory/85 hover:text-ivory"
              }`}
              activeProps={{ className: "!text-carnival font-medium" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className={`lg:hidden grid h-10 w-10 place-items-center rounded-full border ${
            scrolled ? "border-border text-crimson" : "border-ivory/40 text-ivory"
          }`}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-ivory border-t border-border">
          <nav className="flex flex-col p-6 gap-1">
            {links.map((l) => (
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
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
