import { cn } from "@/lib/utils";

/**
 * Huurbaken technical annotation.
 *
 * A small, repeatable piece of the brand language used beside drawings and
 * photographs. It never carries factual claims; codes and labels are editorial
 * identifiers for the study in view.
 */
export default function Annotation({
  code,
  label,
  tone = "dark",
  line = true,
  className,
}) {
  const light = tone === "light";
  return (
    <span
      className={cn(
        "annotation inline-flex items-center gap-2.5",
        light ? "text-ivory/60" : "text-muted",
        className,
      )}
    >
      {line && (
        <span
          aria-hidden="true"
          className={cn("h-px w-7", light ? "bg-ivory/35" : "bg-forest/25")}
        />
      )}
      {code && (
        <span className={light ? "text-terracotta-light" : "text-terracotta-ink"}>
          {code}
        </span>
      )}
      {label && <span>{label}</span>}
    </span>
  );
}
