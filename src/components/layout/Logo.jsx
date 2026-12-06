import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Huurbaken wordmark.
 *
 * variant="light" is the ivory wordmark for dark backgrounds (transparent
 * header, hero, footer). variant="dark" is the forest wordmark for light
 * surfaces (scrolled header, admin).
 *
 * The PNG keeps a small margin inside its canvas, so widths rather than crops
 * control its optical size. `className` fully owns the rendered width — pass a
 * responsive set of utilities from the call site.
 *
 * `priority` marks the wordmark as above the fold so it loads immediately.
 * Next 16 deprecated the `priority` prop on next/image, so this maps to
 * `loading="eager"` instead of the removed attribute.
 */
export default function Logo({
  variant = "light",
  className,
  priority = false,
  sizes = "(max-width: 1024px) 190px, 240px",
}) {
  const src =
    variant === "dark"
      ? "/brand/huurbaken-logo-dark.png"
      : "/brand/huurbaken-logo.png";

  return (
    <Image
      src={src}
      alt="Huurbaken"
      width={800}
      height={274}
      loading={priority ? "eager" : "lazy"}
      sizes={sizes}
      className={cn("h-auto", className ?? "w-[152px] sm:w-[176px]")}
    />
  );
}
