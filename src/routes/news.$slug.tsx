import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { ArticleCard } from "@/components/site/ArticleCard";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Facebook,
  Link2,
  Linkedin,
  Twitter,
} from "lucide-react";
import {
  formatDate,
  getArticle,
  isPublished,
  neighbours,
  readingTime,
  related,
} from "@/content/articles";
import { img } from "@/assets/images";

const SITE = "https://seagull-coastal-majesty.lovable.app";

export const Route = createFileRoute("/news/$slug")({
  head: ({ params }) => {
    const a = getArticle(params.slug);
    const url = `${SITE}/news/${params.slug}`;
    if (!a) {
      return {
        meta: [
          { title: "Story coming soon: Seagull Band" },
          { name: "description", content: "This story will be published soon." },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const description = a.excerpt;
    return {
      meta: [
        { title: `${a.title}: Seagull Band` },
        { name: "description", content: description },
        { property: "og:title", content: a.title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:image", content: a.image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: a.image },
        ...(isPublished(a) ? [] : [{ name: "robots", content: "noindex" }]),
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: isPublished(a)
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Article",
                headline: a.title,
                description,
                image: [a.image],
                datePublished: a.date,
                articleSection: a.category,
                mainEntityOfPage: url,
                author: { "@type": "Organization", name: "Seagull Band" },
                publisher: { "@type": "Organization", name: "Seagull Band" },
              }),
            },
          ]
        : undefined,
    };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const article = getArticle(slug);

  if (!article || !isPublished(article)) {
    return <ComingSoon title={article?.title} image={article?.image ?? img.parade} />;
  }

  const { prev, next } = neighbours(slug);
  const rel = related(slug);
  const url = `${SITE}/news/${slug}`;

  return (
    <PageShell>
      <article>
        {/* Hero */}
        <header className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={article.image}
              alt={article.imageAlt}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(15,30,45,0.72) 0%, rgba(15,30,45,0.55) 45%, var(--background) 100%)",
              }}
            />
          </div>
          <div className="relative mx-auto max-w-4xl px-6 pt-40 pb-20 md:pt-52 md:pb-28">
            <Link
              to="/news"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-ivory/80 transition hover:text-gold"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to News
            </Link>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.25em] text-gold">
              <span className="rounded-full border border-gold/40 px-3 py-1">{article.category}</span>
              <span className="inline-flex items-center gap-2 text-ivory/75">
                <Calendar className="h-3.5 w-3.5" /> {formatDate(article)}
              </span>
              <span className="inline-flex items-center gap-2 text-ivory/75">
                <Clock className="h-3.5 w-3.5" /> {readingTime(article)} min read
              </span>
            </div>
            <h1 className="mt-6 font-display text-4xl md:text-6xl text-ivory leading-[1.02] text-balance">
              {article.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-ivory/85 leading-relaxed">{article.excerpt}</p>
          </div>
        </header>

        {/* Body */}
        <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
          <div className="space-y-8">
            {article.body!.map((b, i) => {
              if (b.type === "p")
                return (
                  <p key={i} className="text-lg leading-[1.85] text-foreground/80">
                    {b.text}
                  </p>
                );
              if (b.type === "h")
                return (
                  <h2 key={i} className="pt-6 font-display text-3xl md:text-4xl text-crimson">
                    {b.text}
                  </h2>
                );
              if (b.type === "quote")
                return (
                  <blockquote
                    key={i}
                    className="my-4 border-l-2 border-gold pl-8 py-2 font-display text-2xl md:text-3xl leading-snug text-crimson"
                  >
                    {b.text}
                    {b.attribution && (
                      <footer className="mt-4 text-[11px] uppercase tracking-[0.25em] text-foreground/55 font-sans">
                        {b.attribution}
                      </footer>
                    )}
                  </blockquote>
                );
              return (
                <figure key={i} className="my-6">
                  <img
                    src={b.src}
                    alt={b.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-sm object-cover"
                  />
                  {b.caption && (
                    <figcaption className="mt-3 text-xs text-foreground/55">{b.caption}</figcaption>
                  )}
                </figure>
              );
            })}
          </div>

          {/* Share */}
          <div className="mt-16 flex flex-wrap items-center gap-4 border-t border-border/60 pt-8">
            <span className="eyebrow">Share this story</span>
            <div className="flex gap-3">
              <ShareLink
                label="Share on X"
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(article.title)}`}
              >
                <Twitter className="h-4 w-4" />
              </ShareLink>
              <ShareLink
                label="Share on Facebook"
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
              >
                <Facebook className="h-4 w-4" />
              </ShareLink>
              <ShareLink
                label="Share on LinkedIn"
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
              >
                <Linkedin className="h-4 w-4" />
              </ShareLink>
              <button
                type="button"
                aria-label="Copy link"
                onClick={() => navigator.clipboard?.writeText(url)}
                className="grid h-10 w-10 place-items-center rounded-full border border-border text-crimson transition hover:border-crimson hover:bg-crimson hover:text-ivory"
              >
                <Link2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Prev / Next */}
          <nav className="mt-10 grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link
                to="/news/$slug"
                params={{ slug: prev.slug }}
                className="group rounded-sm border border-border/60 p-6 transition hover:border-crimson"
              >
                <div className="eyebrow flex items-center gap-2">
                  <ArrowLeft className="h-3 w-3" /> Previous
                </div>
                <div className="mt-2 font-display text-xl text-crimson group-hover:text-carnival transition">
                  {prev.title}
                </div>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                to="/news/$slug"
                params={{ slug: next.slug }}
                className="group rounded-sm border border-border/60 p-6 text-right transition hover:border-crimson sm:col-start-2"
              >
                <div className="eyebrow flex items-center justify-end gap-2">
                  Next <ArrowRight className="h-3 w-3" />
                </div>
                <div className="mt-2 font-display text-xl text-crimson group-hover:text-carnival transition">
                  {next.title}
                </div>
              </Link>
            )}
          </nav>
        </div>

        {/* Related */}
        {rel.length > 0 && (
          <section className="border-t border-border/60 bg-[color:var(--ivory-deep)]">
            <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
              <div className="eyebrow">Related stories</div>
              <h2 className="mt-4 font-display text-3xl md:text-5xl text-crimson">
                Keep reading.
              </h2>
              <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-3">
                {rel.map((a) => (
                  <ArticleCard key={a.slug} a={a} />
                ))}
              </div>
              <div className="mt-14">
                <Link
                  to="/news"
                  className="inline-flex items-center gap-2 rounded-full border border-crimson px-8 py-3 text-xs uppercase tracking-[0.25em] text-crimson transition hover:bg-crimson hover:text-ivory"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Back to News
                </Link>
              </div>
            </div>
          </section>
        )}
      </article>
    </PageShell>
  );
}

function ShareLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full border border-border text-crimson transition hover:border-crimson hover:bg-crimson hover:text-ivory"
    >
      {children}
    </a>
  );
}

function ComingSoon({ title, image }: { title?: string; image: string }) {
  return (
    <PageShell>
      <section className="relative min-h-[86vh] overflow-hidden">
        <div className="absolute inset-0">
          <img src={image} alt="" className="h-full w-full object-cover ken-burns" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(15,30,45,0.78) 0%, rgba(15,30,45,0.6) 50%, var(--background) 100%)",
            }}
          />
        </div>
        <div className="relative mx-auto flex min-h-[86vh] max-w-3xl flex-col justify-center px-6 py-40 text-center">
          <div className="eyebrow !text-gold">Coming Soon</div>
          <h1 className="mt-6 font-display text-4xl md:text-6xl text-ivory leading-[1.05] text-balance">
            {title ?? "This story is on its way."}
          </h1>
          <p className="mt-6 text-lg text-ivory/85">This story will be published soon.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="rounded-full bg-crimson px-8 py-3.5 text-sm font-medium text-ivory transition hover:bg-carnival"
            >
              Return to Homepage
            </Link>
            <Link
              to="/news"
              className="rounded-full border border-ivory/60 px-8 py-3.5 text-sm font-medium text-ivory transition hover:bg-ivory hover:text-crimson"
            >
              Browse Other Stories
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
