import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { sortedArticles, articleHref } from "@/content/articles";
import { OFFICIAL_VOTING_URL } from "@/content/voting";

const pages = [
  { to: "/", label: "Home", keywords: "start landing" },
  { to: "/about", label: "About", keywords: "story themes" },
  { to: "/history", label: "History", keywords: "founded 2004 past" },
  { to: "/leadership", label: "Leadership", keywords: "senator ita-giwa founder" },
  { to: "/performances", label: "Performances", keywords: "shows events" },
  { to: "/awards", label: "Awards", keywords: "prizes winners" },
  { to: "/carnival-experience", label: "Carnival Experience", keywords: "parade" },
  { to: "/beyond-december", label: "Beyond December", keywords: "innovation" },
  { to: "/gallery", label: "Gallery", keywords: "photos videos pictures" },
  { to: "/gallery/biporal-banana-island", label: "BIPORAL Gallery", keywords: "banana island lagos" },
  { to: "/stories/biporal-banana-island", label: "BIPORAL Story", keywords: "banana island lagos" },
  { to: "/join", label: "Join the Band", keywords: "register membership costume" },
  { to: OFFICIAL_VOTING_URL, label: "Vote Seagull", keywords: "voting official Carnival Calabar" },
  { to: "/sponsorship", label: "Sponsorship", keywords: "partner proposal" },
  { to: "/shop", label: "Shop", keywords: "merch" },
  { to: "/news", label: "News", keywords: "press articles" },
  { to: "/contact", label: "Contact", keywords: "email address phone" },
];

export function SiteSearch({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    if (/^https?:/.test(href)) window.open(href, "_blank", "noopener,noreferrer");
    else navigate({ to: href });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search the site"
        title="Search"
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors ${
          tone === "dark"
            ? "border-border text-crimson hover:bg-muted"
            : "border-ivory/40 text-ivory hover:bg-ivory/10"
        }`}
      >
        <Search className="h-[18px] w-[18px]" />
      </button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search pages and stories..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">
            {pages.map((p) => (
              <CommandItem key={p.to} value={`${p.label} ${p.keywords}`} onSelect={() => go(p.to)}>
                {p.label}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Stories">
            {sortedArticles.map((a) => (
              <CommandItem
                key={a.slug}
                value={`${a.title} ${a.category} ${a.excerpt}`}
                onSelect={() => go(articleHref(a))}
              >
                <span className="line-clamp-1">{a.title}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
