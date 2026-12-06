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
            tone === "light" && "text-gold",
            align === "center" && "justify-center",
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "mt-4 text-3xl leading-[1.1] sm:text-4xl lg:text-[2.75rem]",
          tone === "light" ? "text-ivory" : "text-forest",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {text && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            tone === "light" ? "text-ivory/70" : "text-muted",
          )}
        >
          {text}
        </p>
      )}
    </div>
  );
}