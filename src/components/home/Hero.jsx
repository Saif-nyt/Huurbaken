import Button from "@/components/ui/Button";
import Blueprint from "@/components/ui/Blueprint";
import Container from "@/components/ui/Container";
import HeroMedia from "./HeroMedia";

/**
 * Full-height editorial hero. The photograph fills the viewport and the type
 * block sits low and to the left, leaving deliberate negative space above the
 * headline for the transparent header to breathe.
 */
export default function Hero({ locale, dict }) {
  const hero = dict.hero;
  const lines = hero.titleLines ?? [hero.title];

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-forest-deep text-ivory">
      <HeroMedia src="/images/hero.jpg" alt={hero.imageAlt} />

      {/* Directional scrims keep the type crisp without flattening the photo */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep via-forest-deep/55 to-forest-deep/20"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-deep/90 via-forest-deep/35 to-transparent"
      />

      <Container className="relative pb-16 pt-36 sm:pb-20 lg:pb-28 lg:pt-44">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7 xl:col-span-6">
            <div
              className="hero-in flex items-center gap-3"
              style={{ animationDelay: "0.3s" }}
            >
              <span className="text-[0.7rem] font-semibold leading-none tracking-[0.2em] text-terracotta">
                01
              </span>
              <span aria-hidden className="h-px w-9 bg-ivory/35" />
              <span className="spec text-ivory/55">
                {dict.sections.introduction}
              </span>
            </div>

            <p
              className="hero-in eyebrow mt-6 text-terracotta"
              style={{ animationDelay: "0.35s" }}
            >
              {hero.eyebrow}
            </p>

            <h1 className="display-1 mt-7 max-w-[16ch] text-ivory">
              {lines.map((line, index) => (
                <span
                  key={line}
                  className="hero-in block"
                  style={{ animationDelay: `${0.45 + index * 0.12}s` }}
                >
                  {line}
                </span>
              ))}
            </h1>

            <p
              className="hero-in lead mt-8 max-w-xl text-ivory/75"
              style={{ animationDelay: "0.72s" }}
            >
              {hero.text}
            </p>

            <div
              className="hero-in mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ animationDelay: "0.86s" }}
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
              className="hero-in mt-12 flex flex-wrap gap-x-8 gap-y-3"
              style={{ animationDelay: "1s" }}
            >
              {hero.trust.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ivory/65"
                >
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full bg-terracotta"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Editorial caption block, aligned to the baseline on wide screens */}
          <div className="hidden lg:col-span-5 lg:block xl:col-span-6">
            <div
              className="hero-in mb-9 ml-auto max-w-sm text-ivory/30"
              style={{ animationDelay: "1.05s" }}
            >
              <Blueprint
                variant="elevation"
                strokeWidth={0.9}
                className="h-auto w-full"
              />
              <div className="mt-3 flex items-baseline justify-between gap-4">
                <span className="spec text-ivory/40">{hero.planLabel}</span>
                <span className="spec text-ivory/30">1 : 100</span>
              </div>
            </div>

            <div
              className="hero-in ml-auto max-w-xs border-l border-ivory/25 pl-6"
              style={{ animationDelay: "1.15s" }}
            >
              <p className="label leading-relaxed text-ivory/55">
                {hero.caption}
              </p>
              <div className="mt-5 h-px w-16 bg-terracotta" />
            </div>
          </div>
        </div>
      </Container>

      <div
        aria-hidden
        className="pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <div
          className="hero-in flex flex-col items-center gap-3"
          style={{ animationDelay: "1.25s" }}
        >
          <span className="text-[0.58rem] font-semibold uppercase tracking-[0.32em] text-ivory/40">
            {hero.scroll}
          </span>
          <span className="relative block h-12 w-px overflow-hidden bg-ivory/20">
            <span className="hero-scroll-dot absolute left-0 top-0 block h-4 w-px bg-terracotta" />
          </span>
        </div>
      </div>
    </section>
  );
}
