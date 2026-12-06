import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * variant="light" is the ivory wordmark for dark backgrounds.
 * variant="dark" is the forest-green wordmark for light backgrounds.
 *
 * `priority` marks the wordmark as above the fold so it loads immediately.
 * Next 16 deprecated the `priority` prop on next/image, so this maps to
 * `loading="eager"` instead of the removed attribute.
 */
export default function Logo({ variant = "light", className, priority = false }) {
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
      sizes="(max-width: 640px) 130px, 168px"
      className={cn("h-auto w-[148px] sm:w-[168px]", className)}
    />
  );
}