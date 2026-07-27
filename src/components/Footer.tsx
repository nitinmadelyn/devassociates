import { Instagram, Facebook } from "lucide-react";
import Logo from "./Logo";
import { business, navLinks } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-ink border-t border-gold/15 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid md:grid-cols-[auto_1fr_auto] gap-12">
        <div className="max-w-xs">
          <Logo className="h-14" />
          <p className="text-xs text-cream/50 mt-4 leading-relaxed">
            Interior design, architecture &amp; civil execution across
            Ahmedabad &amp; nearby Gujarat.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-xs uppercase tracking-widest2 text-cream/60 hover:text-gold transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex md:flex-col gap-4 md:items-end">
          <a
            href={business.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="h-9 w-9 flex items-center justify-center border border-cream/20 text-cream/60 hover:border-gold hover:text-gold transition-colors duration-300"
          >
            <Instagram size={16} />
          </a>
          <a
            href="#"
            aria-label="Facebook"
            className="h-9 w-9 flex items-center justify-center border border-cream/20 text-cream/60 hover:border-gold hover:text-gold transition-colors duration-300"
          >
            <Facebook size={16} />
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-14 pt-6 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-cream/40">
        <p>
          &copy; {year} {business.name}. All rights reserved.
        </p>
        <p>{business.address}</p>
      </div>
    </footer>
  );
}
