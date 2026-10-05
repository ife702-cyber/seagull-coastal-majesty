import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Calendar } from "lucide-react";
import { type Article, formatDate, isPublished } from "@/content/articles";

export function ArticleCard({ a, priority = false }: { a: Article; priority?: boolean }) {
  const inner = (
    <>
      <div className="relative overflow-hidden rounded-sm bg-[color:var(--ivory-deep)]">
        <img
          src={a.image}
          alt={a.imageAlt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="w-full aspect-[4/3] object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 rounded-full bg-ivory/95 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-crimson">
          {a.category}
        </span>
        {!a.externalUrl && !isPublished(a) && (
          <span className="absolute top-4 right-4 rounded-full bg-crimson/90 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-ivory">
            Soon
          </span>
        )}
      </div>
      <div className="mt-5 eyebrow flex items-center gap-2">
        <Calendar className="h-3 w-3" /> {formatDate(a)}
        {a.publication && <span className="text-foreground/75">· {a.publication}</span>}
      </div>
      <h3 className="mt-3 font-display text-2xl text-crimson leading-snug transition group-hover:text-carnival">
        {a.title}
      </h3>
      <p className="mt-3 text-sm text-foreground/70 leading-relaxed line-clamp-3">{a.excerpt}</p>
      <span className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-carnival opacity-0 transition duration-500 group-hover:opacity-100">
        Read story <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </>
  );

  const className =
    "group block transition duration-500 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-carnival/50";

  if (a.externalUrl) {
    return (
      <a href={a.externalUrl} target="_blank" rel="noopener noreferrer" className={className}>
        {inner}
      </a>
    );
  }

  if (a.storyPath) {
    return (
      <Link to={a.storyPath} className={className}>
        {inner}
      </Link>
    );
  }

  return (
    <Link to="/news/$slug" params={{ slug: a.slug }} className={className}>
      {inner}
    </Link>
  );
}
