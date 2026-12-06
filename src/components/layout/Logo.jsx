import Image from "next/image";
import { cn } from "@/lib/utils";

// Intrinsic geometry of the supplied SVG identity. Both the primary and the
// reversed wordmark share this 900:160 viewBox.
const WORDMARK_WIDTH = 900;
const WORDMARK_HEIGHT = 160;

/**
 * Huurbaken wordmark — the supplied SVG identity, used unmodified.
 *
 * variant="light" is the ivory artwork for forest or photographic surfaces;
 * variant="dark" is the forest artwork for alabaster surfaces. The intrinsic
 * width/height plus w-auto means callers only set a height, so the mark can
 * never be stretched, cropped or independently resized. SVG bytes are served
 * unoptimized so the original curves and typography stay crisp.
 */
export default function Logo({
  variant = "light",
  className,
  priority = false,
}) {
  const src =
    variant === "dark"
      ? "/brand/huurbaken-logo.svg"
      : "/brand/huurbaken-logo-white.svg";

  return (
    <Image
      src={src}
      alt="Huurbaken"
      width={WORDMARK_WIDTH}
      height={WORDMARK_HEIGHT}
      priority={priority}
      unoptimized
      className={cn("block w-auto max-w-full shrink-0", className ?? "h-9")}
    />
  );
}
