import Annotation from "@/components/ui/Annotation";
import Button from "@/components/ui/Button";
import Blueprint from "@/components/ui/Blueprint";
import Container from "@/components/ui/Container";
import HeroMedia from "./HeroMedia";

/**
 * Full-height editorial hero. The photograph fills the viewport and the type
 * block sits low and to the left, leaving deliberate negative space at the top
 * for the transparent header to breathe. The headline is set wide enough to
 * hold two or three lines rather than a tall stack of short words.
 */
export default function Hero({ locale, dict }) {
  const hero = dict.hero;
  const lines = hero.titleLines ?? [hero.title];

  return (
    <section
      data-header-tone="light"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-forest-deep text-ivory"
    >
      <HeroMedia src="/images/hero.jpg" alt={hero.imageAlt} />

      {/* Directional scrims keep the type crisp without flattening the photo */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep via-forest-deep/55 to-forest-deep/15"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-deep/90 via-forest-deep/35 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-44 bg-gradient-to-b from-forest-deep/70 to-transparent"
      />

      <Container className="relative pb-12 pt-28 sm:pb-14 sm:pt-32 lg:pb-16 lg:pt-36">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8 xl:col-span-8">
            <div
              className="hero-in flex items-center gap-3"
              style={{ animationDelay: "0.15s" }}
            >
              <span className="text-[0.72rem] font-semibold leading-none tracking-[0.2em] text-terracotta-light">
                01
              </span>
              <span aria-hidden className="h-px w-10 bg-ivory/35" />
              <span className="spec text-ivory/60">{hero.eyebrow}</span>
            </div>

            <h1 className="display-1 mt-6 max-w-[20ch] text-ivory">
              {lines.map((line, index) => (
                <span
                  key={line}
                  className="hero-in block"
                  style={{ animationDelay: `${0.24 + index * 0.1}s` }}
                >
                  {line}
                </span>
              ))}
            </h1>

            <p
              className="hero-in lead mt-7 max-w-lg text-ivory/75"
              style={{ animationDelay: "0.46s" }}
            >
              {hero.text}
            </p>

            <div
              className="hero-in mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "0.56s" }}
            >
              <Button
                href={`/${locale}/sell-property`}
                variant="accent"
                size="lg"
              >
                {hero.primary}
                <span
                  aria-hidden
                  className="transition-transform duration-300 ease-out group-hover:translate-x-1"
                >
                  →
                </span>
              </Button>
              <Button
                href={`/${locale}/how-it-works`}
                variant="outlineLight"
                size="lg"
              >
                {hero.secondary}
              </Button>
            </div>

            <ul
              className="hero-in mt-9 flex flex-wrap gap-x-7 gap-y-3"
              style={{ animationDelay: "0.66s" }}
            >
              {hero.trust.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-ivory/60"
                >
                  <span aria-hidden className="h-px w-3.5 bg-terracotta" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Editorial caption block, aligned to the baseline on wide screens */}
          <div className="hidden lg:col-span-4 lg:block">
            <div
              className="hero-in mb-8 ml-auto max-w-[21rem] text-ivory/30"
              style={{ animationDelay: "0.7s" }}
            >
              <Blueprint
                variant="elevation"
                strokeWidth={0.9}
                className="h-auto w-full"
              />
              <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-ivory/15 pt-2">
                <span className="spec text-ivory/40">{hero.planLabel}</span>
                <span className="spec text-ivory/30">1 : 100</span>
              </div>
            </div>

            <div
              className="hero-in ml-auto max-w-xs border-l border-ivory/25 pl-5"
              style={{ animationDelay: "0.78s" }}
            >
              <p className="label leading-relaxed text-ivory/55">
                {hero.caption}
              </p>
              <div className="mt-4 h-px w-14 bg-terracotta" />
              <Annotation
                tone="light"
                code={dict.annotations.codes.site}
                label={dict.annotations.urbanResidential}
                line={false}
                className="mt-4"
              />
            </div>
          </div>
        </div>
      </Container>

      <div
        aria-hidden
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <div
          className="hero-in flex flex-col items-center gap-2.5"
          style={{ animationDelay: "0.86s" }}
        >
          <span className="text-[0.56rem] font-semibold uppercase tracking-[0.32em] text-ivory/40">
            {hero.scroll}
          </span>
          <span className="relative block h-10 w-px overflow-hidden bg-ivory/20">
            <span className="hero-scroll-dot absolute left-0 top-0 block h-4 w-px bg-terracotta" />
          </span>
        </div>
      </div>
    </section>
  );
}
