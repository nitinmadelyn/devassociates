"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { business, reviews } from "@/lib/data";

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setIndex((i) => (i + 1) % reviews.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setIndex((i) => (i - 1 + reviews.length) % reviews.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const review = reviews[index];

  return (
    <section id="reviews" className="relative bg-cream py-28 md:py-36">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <SectionHeading
          eyebrow="Client Reviews"
          title="Trusted by Homeowners & Businesses"
          align="center"
          light
        />

        <div className="mt-16 flex items-center justify-center gap-2 text-ink">
          <span className="flex gap-1 text-gold-dark">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
            ))}
          </span>
          <span className="font-serif text-2xl">{business.rating.toFixed(1)}</span>
          <span className="text-sm text-ink/50">
            from {business.reviewCount}+ Google reviews
          </span>
        </div>

        <div className="relative mt-14 min-h-[360px] sm:min-h-[320px] md:min-h-[280px] flex items-center justify-center">
          <button
            onClick={prev}
            aria-label="Previous review"
            className="hidden md:flex absolute left-0 items-center justify-center h-11 w-11 rounded-full border border-ink/15 text-ink/60 hover:border-gold hover:text-gold transition-colors duration-300"
          >
            <ChevronLeft size={18} />
          </button>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={review.name}
              custom={direction}
              initial={{ opacity: 0, x: 60 * direction }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 * direction }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl mx-auto text-center px-4 md:px-16"
            >
              <Quote className="mx-auto text-gold-dark/50 mb-6" size={36} strokeWidth={1} />
              <p className="font-serif text-xl md:text-2xl italic text-ink leading-relaxed text-balance">
                &ldquo;{review.text}&rdquo;
              </p>
              <p className="mt-8 text-ink font-medium">{review.name}</p>
              <p className="text-xs uppercase tracking-widest2 text-ink/40 mt-1">
                {review.meta}
              </p>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={next}
            aria-label="Next review"
            className="hidden md:flex absolute right-0 items-center justify-center h-11 w-11 rounded-full border border-ink/15 text-ink/60 hover:border-gold hover:text-gold transition-colors duration-300"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="flex md:hidden items-center justify-center gap-6 mt-4">
          <button onClick={prev} aria-label="Previous review" className="text-ink/60">
            <ChevronLeft size={22} />
          </button>
          <button onClick={next} aria-label="Next review" className="text-ink/60">
            <ChevronRight size={22} />
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 mt-8">
          {reviews.map((r, i) => (
            <button
              key={r.name}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              aria-label={`Go to review ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-6 bg-gold-dark" : "w-1.5 bg-ink/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
