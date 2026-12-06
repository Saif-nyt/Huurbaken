import { cn } from "@/lib/utils";

/**
 * Editorial section opener — the outlined index numeral, a tracked label and an
 * optional title/lead. This is the numbering motif that runs through the site
 * (01 / THE PROPERTY, 02 / THE APPROACH, …).
 */
export default function SectionIndex({
  index,
  label,
  title,
  text,
  tone = "dark",
  align = "left",
  className,
  titleClassName,
  children,
}) {
  const light = tone === "light";

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-end justify-between gap-6 border-t pt-4",
          light ? "border-ivory/20" : "border-forest/20",
        )}
      >
        <span
          className={cn(
            "section-index",
            light && "section-index--light",
          )}
        >
          {index}
        </span>
        <span
          className={cn(
            "spec pb-1",
            light ? "text-ivory/55" : "text-muted",
          )}
        >
          {label}
        </span>
      </div>

      {title && (
        <h2
          className={cn(
            "display-2 mt-7",
            light ? "text-ivory" : "text-forest",
            titleClassName,
          )}
        >
          {title}
        </h2>
      )}

      {text && (
        <p
          className={cn(
            "lead mt-5 max-w-2xl",
            light ? "text-ivory/70" : "text-muted",
          )}
        >
          {text}
        </p>
      )}

      {children}
    </div>
  );
}
