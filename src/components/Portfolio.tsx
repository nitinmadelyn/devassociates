"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import FallbackImage from "./FallbackImage";
import { portfolio } from "@/lib/data";

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative bg-ink py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeading
          eyebrow="Our Portfolio"
          title="Spaces We've Brought to Life"
          description="A selection of residential, commercial, and architectural projects across Ahmedabad & nearby Gujarat."
          align="center"
        />
      </div>

      <div className="mt-24 flex flex-col gap-28 md:gap-40">
        {portfolio.map((project, i) => {
          const reversed = i % 2 === 1;
          return (
            <div
              key={project.title}
              className="max-w-7xl mx-auto px-6 lg:px-12 w-full"
            >
              <div
                className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${
                  reversed ? "md:[direction:rtl]" : ""
                }`}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.85, clipPath: "inset(8% round 4px)" }}
                  whileInView={{ opacity: 1, scale: 1, clipPath: "inset(0% round 4px)" }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                  className="relative aspect-[4/3] w-full [direction:ltr]"
                >
                  <FallbackImage
                    src={project.image}
                    alt={project.title}
                    label={project.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-gold/20" />
                  <span className="absolute top-5 left-5 bg-ink/80 backdrop-blur-sm text-gold text-[10px] uppercase tracking-widest2 px-3 py-1.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.8, delay: 0.15 }}
                  className="[direction:ltr]"
                >
                  <p className="text-gold text-xs uppercase tracking-widest2 mb-4">
                    {project.category}
                  </p>
                  <h3 className="font-serif text-3xl md:text-4xl text-cream mb-5">
                    {project.title}
                  </h3>
                  <p className="text-cream/60 text-sm md:text-base leading-relaxed max-w-md">
                    {project.description}
                  </p>
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
