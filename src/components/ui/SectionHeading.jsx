import { cn } from "@/lib/utils";

export default function SectionHeading({
  eyebrow,
  title,
  text,
  tone = "dark",
  align = "left",
  className,
  titleClassName,
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "eyebrow",
            tone === "light" && "text-terracotta",
            align === "center" && "justify-center",
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "display-2 mt-5",
          tone === "light" ? "text-ivory" : "text-forest",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {text && (
        <p
          className={cn(
            "lead mt-5",
            tone === "light" ? "text-ivory/70" : "text-muted",
          )}
        >
          {text}
        </p>
      )}
    </div>
  );
}
