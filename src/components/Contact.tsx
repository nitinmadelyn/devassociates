"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { business } from "@/lib/data";

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  business.address
)}&output=embed`;

export default function Contact() {
  return (
    <section id="contact" className="relative bg-cream py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Design Your Next Space"
          description="Reach out for a free on-site consultation across Ahmedabad and nearby Gujarat. We typically respond within a few hours."
          light
        />

        <div className="mt-16 grid md:grid-cols-2 gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-between bg-ink text-cream p-10 md:p-12"
          >
            <div className="space-y-8">
              <div className="flex gap-4">
                <MapPin className="text-gold shrink-0 mt-1" size={22} />
                <div>
                  <p className="text-xs uppercase tracking-widest2 text-gold mb-2">
                    Studio Address
                  </p>
                  <p className="text-cream/70 text-sm leading-relaxed">
                    {business.address}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="text-gold shrink-0 mt-1" size={22} />
                <div>
                  <p className="text-xs uppercase tracking-widest2 text-gold mb-2">
                    Working Hours
                  </p>
                  <p className="text-cream/70 text-sm leading-relaxed">
                    {business.hours}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Phone className="text-gold shrink-0 mt-1" size={22} />
                <div>
                  <p className="text-xs uppercase tracking-widest2 text-gold mb-2">
                    Phone
                  </p>
                  <p className="text-cream/70 text-sm leading-relaxed">
                    {business.phone}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href={business.phoneHref}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-gold text-ink px-6 py-4 text-xs uppercase tracking-widest2 font-medium transition-transform duration-300 hover:scale-105"
              >
                <Phone size={16} />
                Call Now
              </a>
              <a
                href={business.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 border border-cream/30 text-cream px-6 py-4 text-xs uppercase tracking-widest2 font-medium transition-colors duration-300 hover:border-gold hover:text-gold"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative min-h-[320px] md:min-h-0"
          >
            <div className="absolute -inset-3 border border-gold/30 pointer-events-none z-10" />
            <iframe
              title="DEV ASSOCIATES location map"
              src={mapSrc}
              className="h-full w-full grayscale contrast-125 min-h-[320px]"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
