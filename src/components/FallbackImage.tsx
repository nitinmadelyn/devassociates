"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Renders a real, optimized <Image> when the file loads successfully, and
 * falls back to an elegant gradient placeholder (with the project title) if
 * the file is missing — so the site looks intentional today and upgrades
 * automatically the moment real photos are dropped into
 * /public/images/portfolio/.
 */
export default function FallbackImage({
  src,
  alt,
  label,
  className = "",
  sizes = "(min-width: 768px) 50vw, 100vw",
}: {
  src: string;
  alt: string;
  label: string;
  className?: string;
  sizes?: string;
}) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`relative flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,_#1c1c1c,_#0b0b0b_75%)] ${className}`}
      >
        <span className="font-serif text-gold/30 text-3xl md:text-4xl text-center px-6">
          {label}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={className}
      onError={() => setErrored(true)}
    />
  );
}
