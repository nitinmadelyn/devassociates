"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { business } from "@/lib/data";

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={business.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      whileHover={{ scale: 1.08 }}
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center h-14 w-14 rounded-full bg-gold text-ink animate-pulse-ring"
    >
      <MessageCircle size={26} />
    </motion.a>
  );
}
