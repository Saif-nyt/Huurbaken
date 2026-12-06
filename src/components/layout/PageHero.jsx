import Image from "next/image";
import Blueprint from "@/components/ui/Blueprint";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";

/**
 * Page opener for every public route except the homepage. It is deliberately
 * darker and calmer than the hero: forest field, architectural grid, a wide
 * editorial headline and — where photography exists — a surveyed image panel
 * with the same corner ticks used across the site.
 */
export default function PageHero({
  eyebrow,
  title,
  text,
  image,
  imageAlt,
  imageLabel,
  children,
  className,
}) {
  return (
    <section
      data-header-tone="light"
      className={cn(
        "relative overflow-hidden border-b border-ivory/10 bg-forest text-ivory",
        className,
      )}
    >
      <div
        aria-hidden
        className="grid-lines pointer-events-none absolute inset-0 opacity-30"
      />
      <Blueprint
        variant="plan"
        strokeWidth={0.8}
        className="pointer-events-none absolute -bottom-16 -right-24 hidden w-[36rem] text-ivory/[0.08] lg:block"
      />

      <Container className="relative grid gap-10 pb-16 pt-28 sm:pt-32 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-20 lg:pt-40">
        <div className={image ? "lg:col-span-7" : "lg:col-span-9"}>
          {eyebrow && (
            <div className="flex items-center gap-3">
              <span aria-hidden className="h-px w-10 bg-terracotta" />
              <p className="eyebrow eyebrow-solo eyebrow--light">{eyebrow}</p>
            </div>
          )}
          <h1 className="display-1 mt-6 max-w-[17ch] text-ivory">{title}</h1>
          {text && (
            <p className="lead mt-7 max-w-2xl text-ivory/70">{text}</p>
          )}
          {children}
        </div>

        {image && (
          <div className="lg:col-span-5">
            <figure className="relative">
              <div className="relative aspect-[5/4] overflow-hidden border border-ivory/15 bg-forest-deep lg:aspect-[4/3]">
                <Image
                  src={image}
                  alt={imageAlt || ""}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 border border-ivory/10"
                />
              </div>
              <span aria-hidden className="pointer-events-none absolute -inset-1.5">
                <span className="absolute left-0 top-0 h-2.5 w-2.5 border-l border-t border-ivory/45" />
                <span className="absolute right-0 top-0 h-2.5 w-2.5 border-r border-t border-ivory/45" />
                <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-ivory/45" />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b border-r border-ivory/45" />
              </span>
              {imageLabel && (
                <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                  <span className="spec text-ivory/65">{imageLabel}</span>
                  <span className="spec text-ivory/55">Study / 01</span>
                </figcaption>
              )}
            </figure>
          </div>
        )}
      </Container>
    </section>
  );
}
