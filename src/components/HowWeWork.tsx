"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { process } from "@/lib/data";

export default function HowWeWork() {
  return (
    <section id="process" className="relative bg-ink py-28 md:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeading
          eyebrow="How We Work"
          title="A Clear, Considered Process"
          description="No guesswork, no surprises. Just four deliberate stages between your first call and a finished space."
          align="center"
        />

        <div className="mt-24 relative">
          <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
          <div className="grid md:grid-cols-4 gap-16 md:gap-8">
            {process.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className="relative text-center md:text-left"
              >
                <div className="hidden md:flex relative z-10 mb-8">
                  <span className="h-4 w-4 rounded-full bg-gold ring-4 ring-ink" />
                </div>
                <span className="font-serif text-5xl md:text-6xl text-gold/25">
                  {item.step}
                </span>
                <h3 className="font-serif text-xl md:text-2xl text-cream mt-3 mb-3">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-cream/60">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
