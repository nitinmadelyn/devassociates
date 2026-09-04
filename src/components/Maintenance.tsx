"use client";

import { motion } from "framer-motion";

/**
 * Temporary "site under maintenance" screen shown in place of the full
 * homepage. To go live again, remove the `MAINTENANCE_MODE` check in
 * src/app/page.tsx (and optionally delete this file) — nothing else on the
 * real site is touched by this component.
 */
export default function Maintenance() {
  return (
    <main className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-ink px-6 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1c1c1c_0%,_#0b0b0b_70%)]" />
      <div className="absolute -inset-x-1/4 top-1/3 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center"
      >
        <h1 className="font-serif text-3xl italic text-gold sm:text-4xl md:text-5xl">
          Website Preview Expired
        </h1>

        <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/60 md:text-base">
          If you&apos;re the owner of this website, please reach out to{" "}
          <a
            href="https://kivva.tech"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold underline underline-offset-4 hover:text-cream transition-colors duration-300"
          >
            Kivva.tech
          </a>
          .
        </p>
      </motion.div>
    </main>
  );
}
