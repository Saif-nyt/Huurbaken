import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Property framing system.
 *
 * Wraps a photograph in a fine architectural border with four corner ticks and
 * an optional editorial label ("PROPERTY STUDY / BERLIN / RESIDENTIAL"). The
 * frame is part of the identity: the photograph should read as a surveyed
 * study, not a stock hero.
 */
export default function Frame({
  src,
  alt,
  label,
  meta,
  ratio = "aspect-[4/5]",
  sizes = "(max-width: 1024px) 100vw, 50vw",
  priority = false,
  className,
  imageClassName,
  children,
}) {
  return (
    <figure className={cn("group/frame relative", className)}>
      <div
        className={cn(
          "relative overflow-hidden bg-stone",
          ratio,
          "img-zoom",
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("object-cover", imageClassName)}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 border border-forest/20"
        />
        {children}
      </div>

      {/* Corner ticks sit outside the image so they never cover the subject. */}
      <span aria-hidden className="pointer-events-none absolute -inset-1.5">
        <span className="absolute left-0 top-0 h-2.5 w-2.5 border-l border-t border-forest/40" />
        <span className="absolute right-0 top-0 h-2.5 w-2.5 border-r border-t border-forest/40" />
        <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-forest/40" />
        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-forest/40" />
      </span>

      {(label || meta) && (
        <figcaption className="mt-3 flex items-baseline justify-between gap-4">
          {label && <span className="spec">{label}</span>}
          {meta && <span className="spec text-forest/45">{meta}</span>}
        </figcaption>
      )}
    </figure>
  );
}
