"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import FallbackImage from "./FallbackImage";
import { business } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative bg-ink py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-16 items-center">
        <SectionHeading
          eyebrow="About the Studio"
          title="Where Artistry Meets Practical Living"
          description={`DEV ASSOCIATES is Ahmedabad's premium interior design and architecture studio, offering a complete range of high-end design services and decoration for commercial and residential spaces across ${business.serviceAreas.slice(0, 3).join(", ")} and beyond. Every project is led hands-on, from first sketch to final handover.`}
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[4/5] w-full max-w-md mx-auto"
        >
          <div className="absolute -inset-4 border border-gold/30" />
          <div className="relative h-full w-full overflow-hidden bg-ink-soft">
            <FallbackImage
              src="/images/about.jpg"
              alt="DEV ASSOCIATES — featured architecture project"
              label="DEV ASSOCIATES"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-gold text-ink px-6 py-5 max-w-[200px]">
            <p className="font-serif text-3xl leading-none">16+</p>
            <p className="text-[11px] uppercase tracking-widest2 mt-2">
              Years Crafting Premium Interiors
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
