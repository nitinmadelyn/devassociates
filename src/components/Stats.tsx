"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";
import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <section className="relative bg-gold py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-wrap items-start justify-center gap-x-16 gap-y-10 md:gap-x-28">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="text-center"
          >
            <AnimatedCounter
              value={stat.value}
              suffix={stat.suffix}
              className="font-serif text-4xl md:text-6xl text-ink block"
            />
            <p className="mt-3 text-[11px] md:text-xs uppercase tracking-widest2 text-ink/70">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
