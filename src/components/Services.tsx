"use client";

import { motion } from "framer-motion";
import {
  Armchair,
  Building2,
  HardHat,
  Lamp,
  LayoutGrid,
  PaintBucket,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { services } from "@/lib/data";

const icons: LucideIcon[] = [
  Armchair,
  Building2,
  HardHat,
  Lamp,
  LayoutGrid,
  PaintBucket,
];

export default function Services() {
  return (
    <section id="services" className="relative bg-cream py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeading
          eyebrow="What We Do"
          title="A Complete Design-to-Build Studio"
          description="From the first sketch to the final finish, every discipline your project needs, under one accountable roof."
          align="center"
          light
        />

        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/10">
          {services.map((service, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.12 }}
                className="group relative bg-cream p-10 overflow-hidden"
              >
                <div className="absolute inset-0 bg-ink translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                <div className="relative z-10">
                  <Icon
                    size={32}
                    strokeWidth={1.2}
                    className="text-gold-dark group-hover:text-gold transition-colors duration-500"
                  />
                  <h3 className="font-serif text-xl md:text-2xl mt-6 mb-3 text-ink group-hover:text-cream transition-colors duration-500">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink/60 group-hover:text-cream/70 transition-colors duration-500">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
