import { Star } from "lucide-react";
import { business } from "@/lib/data";

const items = [
  `${business.rating.toFixed(1)} Rated Studio`,
  `${business.reviewCount}+ Google Reviews`,
  "Residential & Commercial",
  "Interior · Architecture · Civil",
  "Ahmedabad & Nearby Gujarat",
];

const track = [...items, ...items, ...items];

export default function TrustBar() {
  return (
    <div className="relative z-10 border-y border-gold/20 bg-ink py-5 overflow-hidden">
      <div className="flex w-max animate-marquee">
        {track.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-3 px-8 text-cream/60 text-xs md:text-sm uppercase tracking-widest2 whitespace-nowrap"
          >
            <Star size={12} className="text-gold shrink-0" fill="currentColor" strokeWidth={0} />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
