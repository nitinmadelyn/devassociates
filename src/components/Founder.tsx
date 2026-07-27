"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import FallbackImage from "./FallbackImage";
import { founder } from "@/lib/data";

export default function Founder() {
  return (
    <section className="relative bg-ink py-28 md:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid md:grid-cols-[minmax(0,380px)_1fr] gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[3/4] w-full max-w-sm mx-auto md:mx-0"
        >
          <div className="absolute -inset-4 border border-gold/30" />
          <div className="relative h-full w-full bg-ink-soft overflow-hidden">
            <FallbackImage
              src="/images/founder-portrait.jpg"
              alt={founder.name}
              label={founder.name}
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>

        <div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
          >
            <Quote className="text-gold/50 mb-6" size={40} strokeWidth={1} />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-serif italic text-2xl md:text-3xl lg:text-4xl leading-snug text-cream text-balance"
          >
            &ldquo;{founder.quote}&rdquo;
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8"
          >
            <p className="font-serif text-xl text-gold">{founder.name}</p>
            <p className="text-xs uppercase tracking-widest2 text-cream/50 mt-1">
              {founder.role}
            </p>
            <p className="mt-6 text-sm leading-relaxed text-cream/60 max-w-xl">
              {founder.bio}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
