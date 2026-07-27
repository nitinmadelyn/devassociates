import Image from "next/image";

/**
 * DEV ASSOCIATES logo lockup (icon + wordmark + tagline), sourced from
 * public/images/logo.png. It's a wide (~3:2) transparent-background mark,
 * so sizing is controlled by height only — pass a height utility (e.g.
 * "h-10") via className and width follows automatically.
 */
export default function Logo({ className = "h-12" }: { className?: string }) {
  return (
    <Image
      src="/images/logo.png"
      alt="DEV ASSOCIATES — Interior & Architect Consultant"
      width={1536}
      height={1024}
      priority
      className={`w-auto ${className}`}
    />
  );
}
