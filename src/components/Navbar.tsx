"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { navLinks, business } from "@/lib/data";
import Logo from "./Logo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-ink/90 backdrop-blur-md border-b border-gold/20 py-3"
            : "bg-transparent py-6"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-3">
          <button
            onClick={() => scrollToSection("home")}
            aria-label="Go to top"
            className="shrink-0"
          >
            <Logo className="h-24 sm:h-16 md:h-20 lg:h-24 xl:h-28" />
          </button>

          <div className="flex items-center gap-2 sm:gap-3 md:gap-4 shrink-0">
            <a
              href={business.phoneHref}
              className="hidden sm:inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap border border-gold/60 text-gold px-3 md:px-5 text-xs uppercase tracking-widest2 hover:bg-gold hover:text-ink transition-colors duration-300"
            >
              <Phone size={14} />
              Call Now
            </a>

            <button
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-cream/30 text-cream hover:border-gold hover:text-gold transition-colors duration-300"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-ink/98 backdrop-blur-lg flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => scrollToSection(link.id)}
                className={`font-serif text-3xl uppercase tracking-widest2 ${
                  activeId === link.id ? "text-gold" : "text-cream"
                }`}
              >
                {link.label}
              </motion.button>
            ))}
            <a
              href={business.phoneHref}
              className="mt-6 border border-gold text-gold px-8 py-3 text-sm uppercase tracking-widest2"
            >
              Call Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side dot navigation */}
      <div className="hidden xl:flex flex-col gap-5 fixed right-8 top-1/2 -translate-y-1/2 z-40">
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => scrollToSection(link.id)}
            aria-label={`Go to ${link.label}`}
            className="group relative flex items-center justify-end"
          >
            <span
              className={`absolute right-6 whitespace-nowrap text-[10px] uppercase tracking-widest2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                activeId === link.id ? "text-gold" : "text-cream"
              }`}
            >
              {link.label}
            </span>
            <span
              className={`block rounded-full border transition-all duration-300 ${
                activeId === link.id
                  ? "w-2.5 h-2.5 bg-gold border-gold"
                  : "w-1.5 h-1.5 bg-transparent border-cream/50 group-hover:border-gold"
              }`}
            />
          </button>
        ))}
      </div>
    </>
  );
}
