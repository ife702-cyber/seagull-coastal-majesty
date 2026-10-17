import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube } from "lucide-react";
import { socialLinks } from "@/lib/social";
import { SeagullLogo } from "./Logo";
import { TikTokIcon } from "./TikTokIcon";
import { XIcon } from "./XIcon";
import { VOTING_LINK_PROPS } from "@/content/voting";


export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-crimson text-ivory">
      <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 20% 0%, var(--carnival), transparent 60%)" }} />
      <div className="relative mx-auto max-w-7xl px-6 py-20 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="logo-plate inline-flex rounded-2xl bg-ivory px-4 py-3 shadow-sm"><SeagullLogo tone="dark" showTagline={false} /></div>
          <h3 className="mt-6 font-display text-3xl md:text-4xl text-ivory leading-tight">
            The rhythm of the coast, <br /> the grace of a nation.
          </h3>
          <p className="mt-5 max-w-md text-ivory/85 leading-relaxed">
            Seagull Band: a proud pillar of Carnival Calabar, Africa's Biggest Street Party.
          </p>
          <div className="mt-6 flex gap-3">
            <a href={socialLinks.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Follow Seagull Band on Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-gold-bright/50 text-ivory hover:bg-gold-bright hover:text-crimson transition"><Instagram className="h-4 w-4" /></a>
            <a href={socialLinks.facebook.url} target="_blank" rel="noopener noreferrer" aria-label="Follow Seagull Band on Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-gold-bright/50 text-ivory hover:bg-gold-bright hover:text-crimson transition"><Facebook className="h-4 w-4" /></a>
            <a href={socialLinks.tiktok.url} target="_blank" rel="noopener noreferrer" aria-label="Follow Seagull Band on TikTok" className="grid h-10 w-10 place-items-center rounded-full border border-gold-bright/50 text-ivory hover:bg-gold-bright hover:text-crimson transition"><TikTokIcon className="h-4 w-4" /></a>
            <a href={socialLinks.youtube.url} target="_blank" rel="noopener noreferrer" aria-label="Watch Seagull Band on YouTube" className="grid h-10 w-10 place-items-center rounded-full border border-gold-bright/50 text-ivory hover:bg-gold-bright hover:text-crimson transition"><Youtube className="h-4 w-4" /></a>
            <a href={socialLinks.x.url} target="_blank" rel="noopener noreferrer" aria-label="Follow Seagull Band on X" className="grid h-10 w-10 place-items-center rounded-full border border-gold-bright/50 text-ivory hover:bg-gold-bright hover:text-crimson transition"><XIcon className="h-4 w-4" /></a>

          </div>
        </div>
        <div className="md:col-span-2">
          <div className="eyebrow !text-gold-bright">Discover</div>
          <ul className="mt-4 space-y-2 text-ivory/80 text-sm">
            <li><Link to="/about" className="hover:text-gold-bright hover:underline underline-offset-4 transition">About</Link></li>
            <li><Link to="/carnival-experience" className="hover:text-gold-bright hover:underline underline-offset-4 transition">Carnival Experience</Link></li>
            <li><Link to="/beyond-december" className="hover:text-gold-bright hover:underline underline-offset-4 transition">Beyond December</Link></li>
            <li><Link to="/gallery" className="hover:text-gold-bright hover:underline underline-offset-4 transition">Gallery</Link></li>
            <li><Link to="/news" className="hover:text-gold-bright hover:underline underline-offset-4 transition">News</Link></li>
            <li><a {...VOTING_LINK_PROPS} className="hover:text-gold-bright hover:underline underline-offset-4 transition">Vote Seagull</a></li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <div className="eyebrow !text-gold-bright">Get Involved</div>
          <ul className="mt-4 space-y-2 text-ivory/80 text-sm">
            <li><Link to="/join" className="hover:text-gold-bright hover:underline underline-offset-4 transition">Join the Band</Link></li>
            <li><Link to="/sponsorship" className="hover:text-gold-bright hover:underline underline-offset-4 transition">Partner with Us</Link></li>
            <li><Link to="/beyond/gull-nest" className="hover:text-gold-bright hover:underline underline-offset-4 transition">The Gull Nest</Link></li>
            <li><Link to="/contact" className="hover:text-gold-bright hover:underline underline-offset-4 transition">Contact</Link></li>
          </ul>
          <div className="mt-6 text-sm text-ivory/80">
            <a href="mailto:info@seagullband.org" className="hover:text-gold-bright hover:underline underline-offset-4 transition break-words">info@seagullband.org</a>
            <p className="mt-2 text-ivory/85">Big Qua Shopping Mall, Calabar</p>
          </div>
        </div>
        <div className="md:col-span-3">
          <div className="eyebrow !text-gold-bright">Archive</div>
          <ul className="mt-4 space-y-2 text-ivory/80 text-sm">
            <li><Link to="/history" className="hover:text-gold-bright hover:underline underline-offset-4 transition">Our History</Link></li>
            <li><Link to="/leadership" className="hover:text-gold-bright hover:underline underline-offset-4 transition">Leadership</Link></li>
            <li><Link to="/awards" className="hover:text-gold-bright hover:underline underline-offset-4 transition">Awards & Recognition</Link></li>
            <li><Link to="/performances" className="hover:text-gold-bright hover:underline underline-offset-4 transition">Signature Performances</Link></li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-gold/20">
        <div className="mx-auto max-w-7xl px-6 pt-6 pb-24 flex flex-col md:flex-row justify-between gap-3 text-xs text-ivory/80">
          <div>© {new Date().getFullYear()} Seagull Band. Cross River State, Nigeria.</div>
          <div className="tracking-[0.3em] uppercase text-gold-bright/80">Carnival Calabar · Since 2004</div>
        </div>
      </div>
    </footer>
  );
}
