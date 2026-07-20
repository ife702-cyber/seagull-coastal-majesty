import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-crimson text-ivory">
      <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 20% 0%, var(--carnival), transparent 60%)" }} />
      <div className="relative mx-auto max-w-7xl px-6 py-20 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="eyebrow !text-gold">Coastal Majesty</div>
          <h3 className="mt-3 font-display text-3xl md:text-4xl text-ivory">
            The rhythm of the coast, <br /> the grace of a queen.
          </h3>
          <p className="mt-5 max-w-md text-ivory/70 leading-relaxed">
            Seagull Band — a proud pillar of Carnival Calabar, Africa's Biggest Street Party.
          </p>
        </div>
        <div>
          <div className="eyebrow !text-gold">Explore</div>
          <ul className="mt-4 space-y-2 text-ivory/80">
            <li><Link to="/about" className="hover:text-gold transition">About</Link></li>
            <li><Link to="/history" className="hover:text-gold transition">History</Link></li>
            <li><Link to="/leadership" className="hover:text-gold transition">Leadership</Link></li>
            <li><Link to="/awards" className="hover:text-gold transition">Awards</Link></li>
          </ul>
        </div>
        <div>
          <div className="eyebrow !text-gold">Connect</div>
          <ul className="mt-4 space-y-2 text-ivory/80">
            <li><Link to="/gallery" className="hover:text-gold transition">Gallery</Link></li>
            <li><Link to="/performances" className="hover:text-gold transition">Performances</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition">Contact</Link></li>
          </ul>
          <div className="mt-6 flex gap-3">
            <a href="#" className="grid h-10 w-10 place-items-center rounded-full border border-gold/40 hover:bg-gold hover:text-crimson transition"><Instagram className="h-4 w-4" /></a>
            <a href="#" className="grid h-10 w-10 place-items-center rounded-full border border-gold/40 hover:bg-gold hover:text-crimson transition"><Facebook className="h-4 w-4" /></a>
            <a href="#" className="grid h-10 w-10 place-items-center rounded-full border border-gold/40 hover:bg-gold hover:text-crimson transition"><Youtube className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
      <div className="relative border-t border-gold/20">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row justify-between gap-3 text-xs text-ivory/60">
          <div>© {new Date().getFullYear()} Seagull Band. Cross River State, Nigeria.</div>
          <div className="tracking-[0.3em] uppercase text-gold/70">Carnival Calabar · Since 2009</div>
        </div>
      </div>
    </footer>
  );
}
