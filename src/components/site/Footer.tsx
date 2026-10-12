import { Link } from "@tanstack/react-router";
import { Instagram, Facebook } from "lucide-react";
import { socialLinks } from "@/lib/social";
import { SeagullLogo } from "./Logo";
import { TikTokIcon } from "./TikTokIcon";


export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-crimson text-ivory">
      <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 20% 0%, var(--carnival), transparent 60%)" }} />
      <div className="relative mx-auto max-w-7xl px-6 py-20 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="inline-flex rounded-2xl bg-ivory px-4 py-3 shadow-sm"><SeagullLogo tone="dark" showTagline={false} /></div>
          <h3 className="mt-6 font-display text-3xl md:text-4xl text-ivory leading-tight">
            The rhythm of the coast, <br /> the grace of a nation.
          </h3>
          <p className="mt-5 max-w-md text-ivory/70 leading-relaxed">
            Seagull Band: a proud pillar of Carnival Calabar, Africa's Biggest Street Party.
          </p>
          <div className="mt-6 flex gap-3">
            <a href={socialLinks.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Follow Seagull Band on Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-gold/40 hover:bg-gold hover:text-crimson transition"><Instagram className="h-4 w-4" /></a>
            <a href={socialLinks.facebook.url} target="_blank" rel="noopener noreferrer" aria-label="Follow Seagull Band on Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-gold/40 hover:bg-gold hover:text-crimson transition"><Facebook className="h-4 w-4" /></a>
            <a href={socialLinks.tiktok.url} target="_blank" rel="noopener noreferrer" aria-label="Follow Seagull Band on TikTok" className="grid h-10 w-10 place-items-center rounded-full border border-gold/40 hover:bg-gold hover:text-crimson transition"><TikTokIcon className="h-4 w-4" /></a>

          </div>
        </div>
        <div className="md:col-span-2">
          <div className="eyebrow !text-gold">Discover</div>
          <ul className="mt-4 space-y-2 text-ivory/80 text-sm">
            <li><Link to="/about" className="hover:text-gold transition">About</Link></li>
            <li><Link to="/carnival-experience" className="hover:text-gold transition">Carnival Experience</Link></li>
            <li><Link to="/beyond-december" className="hover:text-gold transition">Beyond December</Link></li>
            <li><Link to="/gallery" className="hover:text-gold transition">Gallery</Link></li>
            <li><Link to="/news" className="hover:text-gold transition">News</Link></li>
            <li><Link to="/vote" className="hover:text-gold transition">Vote Seagull</Link></li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <div className="eyebrow !text-gold">Get Involved</div>
          <ul className="mt-4 space-y-2 text-ivory/80 text-sm">
            <li><Link to="/join" className="hover:text-gold transition">Join the Band</Link></li>
            <li><Link to="/sponsorship" className="hover:text-gold transition">Partner with Us</Link></li>
            <li><Link to="/beyond/gull-nest" className="hover:text-gold transition">The Gull Nest</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition">Contact</Link></li>
          </ul>
          <div className="mt-6 text-sm text-ivory/80">
            <a href="mailto:info@seagullband.org" className="hover:text-gold transition break-words">info@seagullband.org</a>
            <p className="mt-2 text-ivory/70">Big Qua Shopping Mall, Calabar</p>
          </div>
        </div>
        <div className="md:col-span-3">
          <div className="eyebrow !text-gold">Archive</div>
          <ul className="mt-4 space-y-2 text-ivory/80 text-sm">
            <li><Link to="/history" className="hover:text-gold transition">Our History</Link></li>
            <li><Link to="/leadership" className="hover:text-gold transition">Leadership</Link></li>
            <li><Link to="/awards" className="hover:text-gold transition">Awards & Recognition</Link></li>
            <li><Link to="/performances" className="hover:text-gold transition">Signature Performances</Link></li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-gold/20">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row justify-between gap-3 text-xs text-ivory/80">
          <div>© {new Date().getFullYear()} Seagull Band. Cross River State, Nigeria.</div>
          <div className="tracking-[0.3em] uppercase text-gold/70">Carnival Calabar · Since 2004</div>
        </div>
      </div>
    </footer>
  );
}
