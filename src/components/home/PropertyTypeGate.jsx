import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Annotation from "@/components/ui/Annotation";
import PropertyElevation from "./PropertyElevation";

/**
 * 01 / Property type — the first decision in the dossier. The hero above it is
 * unnumbered, so the numbered sections run 01…09 without a gap.
 *
 * These are links, not a decorative selector: every panel opens the real
 * six-step form with the corresponding API value already chosen. The URL is
 * the single source of truth, so direct navigation, refresh and history all
 * behave the same way. Illustrations are drawn as elevations rather than
 * icons, matching the survey language used elsewhere on the site.
 */

const OPTIONS = [
  { key: "apartment", slug: "apartment" },
  { key: "house", slug: "house" },
  { key: "multi_family", slug: "multi-family" },
  { key: "mixed_use", slug: "mixed-use" },
];

export default function PropertyTypeGate({ locale, dict }) {
  const gate = dict.propertyGate;

  return (
    <section
      id="property-type"
      data-header-tone="dark"
      className="relative overflow-hidden border-b border-forest/10 bg-alabaster py-20 sm:py-24 lg:py-28"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-forest/15"
      />

      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-x-16">
          <div className="lg:col-span-5">
            <div className="border-t border-forest/20 pt-5 sm:pt-6">
              <div className="flex items-center gap-4">
                <span className="section-index">01</span>
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-terracotta"
                />
                <span className="spec">{gate.label}</span>
              </div>

              <p className="eyebrow mt-9 sm:mt-11">{gate.eyebrow}</p>
              <h2
                id="property-type-heading"
                className="display-2 mt-4 max-w-[13ch] text-forest"
              >
                {gate.title}
              </h2>
              <p className="mt-6 max-w-md border-l border-terracotta/40 pl-5 text-sm leading-relaxed text-muted sm:mt-7 sm:text-base">
                {gate.hint}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex min-h-12 items-center justify-end gap-4 border-t border-forest/20 pt-4 sm:pt-5">
              <Annotation
                code={dict.annotations.codes.propertyType}
                label={dict.annotations.residentialTypologies}
              />
            </div>

            <ul
              aria-labelledby="property-type-heading"
              className="mt-4 border-t border-forest/15"
            >
              {OPTIONS.map((option, index) => {
                const copy = gate.options[option.key];

                return (
                  <Reveal
                    as="li"
                    key={option.key}
                    delay={index * 55}
                    className="min-w-0 border-b border-forest/15"
                  >
                    <Link
                      href={`/${locale}/sell-property?type=${option.slug}`}
                      className="group relative grid grid-cols-[1.5rem_4.5rem_minmax(0,1fr)_2.5rem] items-center gap-3 px-1 py-4 transition-colors duration-300 hover:bg-white/70 focus-visible:bg-white/70 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-terracotta sm:grid-cols-[2rem_7rem_minmax(0,1fr)_3.25rem] sm:gap-5 sm:px-3 sm:py-5"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-terracotta transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                      />
                      <span className="font-serif text-xl text-terracotta-deep/75 sm:text-2xl">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="flex h-14 w-[4.5rem] items-center justify-center bg-ivory-dim/55 sm:h-[4.5rem] sm:w-28">
                        <span className="h-12 w-[4.25rem] text-forest/75 sm:h-14 sm:w-24">
                          <PropertyElevation type={option.key} />
                        </span>
                      </span>

                      <span className="min-w-0">
                        <span className="block font-serif text-xl leading-tight text-forest sm:text-2xl">
                          {copy.name}
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-muted sm:text-sm">
                          {copy.description}
                        </span>
                      </span>

                      <span className="flex flex-col items-center gap-1">
                        <span className="spec text-[0.48rem] tracking-[0.08em] text-forest/50">
                          {gate.select}
                        </span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-forest/20 text-forest/60 transition-colors duration-300 group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-ivory group-focus-visible:border-terracotta group-focus-visible:bg-terracotta group-focus-visible:text-ivory sm:h-9 sm:w-9">
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 20 20"
                            className="h-3.5 w-3.5"
                            fill="none"
                          >
                            <path
                              d="M4 10h11M10 5l5 5-5 5"
                              stroke="currentColor"
                              strokeWidth="1.3"
                              strokeLinecap="square"
                            />
                          </svg>
                        </span>
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </ul>

            <div className="mt-5 flex items-center justify-between gap-4">
              <Annotation
                code="01—04"
                label={dict.annotations.residentialTypologies}
              />
              <span className="spec text-forest/35">
                {dict.frames.elevationScale}
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
