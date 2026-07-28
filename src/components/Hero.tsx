"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Phone, MessageCircle, Star, ChevronDown } from "lucide-react";
import { business, portfolio } from "@/lib/data";

const SLIDE_DURATION = 4500;
// Safety net in case the video's `onEnded`/`onError` never fires (e.g. autoplay
// blocked by the browser) — the portfolio loop still kicks in after this long.
const VIDEO_FALLBACK_MS = 20000;

const headline = ["Crafting", "Timeless,", "Luxury Interiors"];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.14, delayChildren: 0.6 },
  },
};

const wordVariant = {
  hidden: { opacity: 0, y: 60, rotateX: 40 },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Hero() {
  const [videoDone, setVideoDone] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  // Once the reel has played through, hand off to a looping slideshow of the
  // portfolio shots for the rest of the visit.
  useEffect(() => {
    const fallback = setTimeout(() => setVideoDone(true), VIDEO_FALLBACK_MS);
    return () => clearTimeout(fallback);
  }, []);

  useEffect(() => {
    if (!videoDone) return;
    const interval = setInterval(() => {
      setSlideIndex((i) => (i + 1) % portfolio.length);
    }, SLIDE_DURATION);
    return () => clearInterval(interval);
  }, [videoDone]);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden bg-ink"
    >
      {/* Background layer: video first, then a looping portfolio slideshow, with a CSS gradient as guaranteed fallback */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1c1c1c_0%,_#0b0b0b_65%)]" />

        {/*
          Hero video placeholder.
          Replace /public/videos/hero.mov (and optionally /public/images/hero-poster.jpg)
          with the real studio reel once it's ready — this element is already wired up
          to pick it up automatically, no code changes needed.
        */}
        <motion.video
          className="absolute inset-0 h-full w-full object-cover"
          animate={{ opacity: videoDone ? 0 : 0.85 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          autoPlay
          muted
          playsInline
          poster="/images/hero-poster.jpg"
          onEnded={() => setVideoDone(true)}
          onError={() => setVideoDone(true)}
        >
          <source src="/videos/hero.mov" type="video/quicktime" />
          <source src="/videos/hero.mov" type="video/mp4" />
        </motion.video>

        {/* Looping portfolio slideshow, fades in once the reel has finished */}
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: videoDone ? 0.85 : 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={portfolio[slideIndex].image}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={portfolio[slideIndex].image}
                alt={portfolio[slideIndex].title}
                fill
                sizes="100vw"
                priority={slideIndex === 0}
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/20 to-ink/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-ink/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center max-w-5xl mx-auto pt-28">
        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          animate={{ opacity: 1, letterSpacing: "0.4em" }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-gold text-xs md:text-sm uppercase mb-6"
        >
          Ahmedabad&apos;s Premier Interior &amp; Architecture Studio
        </motion.p>

        <motion.h1
          variants={container}
          initial="hidden"
          animate="show"
          className="font-serif text-cream leading-[1.05] text-balance"
          style={{ perspective: 800 }}
        >
          {headline.map((word, i) => (
            <motion.span
              key={word}
              variants={wordVariant}
              className={`inline-block mr-4 last:mr-0 ${
                i === 2
                  ? "text-4xl sm:text-6xl md:text-8xl italic text-gold"
                  : "text-5xl sm:text-7xl md:text-9xl"
              }`}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="mt-8 text-cream/70 text-base md:text-lg max-w-xl mx-auto"
        >
          Bespoke interior design, architecture, and civil execution for
          discerning homes and businesses across Ahmedabad &amp; nearby Gujarat.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.9 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href={business.phoneHref}
            className="group inline-flex items-center gap-2 bg-gold text-ink px-8 py-4 text-xs uppercase tracking-widest2 font-medium transition-transform duration-300 hover:scale-105"
          >
            <Phone size={16} />
            Call Now
          </a>
          <a
            href={business.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border border-cream/40 text-cream px-8 py-4 text-xs uppercase tracking-widest2 font-medium transition-colors duration-300 hover:border-gold hover:text-gold"
          >
            <MessageCircle size={16} />
            WhatsApp Us
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.2 }}
          className="mt-8 flex items-center gap-2 text-cream/80 text-sm"
        >
          <span className="flex gap-0.5 text-gold">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
            ))}
          </span>
          <span>
            {business.rating.toFixed(1)} · {business.reviewCount}+ Google Reviews
          </span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-cream/50"
      >
        <span className="text-[10px] uppercase tracking-widest2">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} />
        </motion.span>
      </motion.div>
    </section>
  );
}
