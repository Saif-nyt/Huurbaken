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
        <div className="grid gap-10 border-t border-forest/20 pt-7 sm:pt-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-3">
            <div className="flex items-baseline gap-3">
              <span className="section-index">01</span>
              <span aria-hidden="true" className="pb-2 text-lg text-forest/25">
                /
              </span>
              <span className="spec pb-1">{gate.label}</span>
            </div>
          </div>

          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="eyebrow">{gate.eyebrow}</p>
              <Annotation
                code={dict.annotations.codes.propertyType}
                label={dict.annotations.residentialTypologies}
              />
            </div>
            <div className="mt-8 grid gap-5 sm:mt-9 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-end lg:gap-10">
              <h2
                id="property-type-heading"
                className="display-2 max-w-[19ch] text-forest"
              >
                {gate.title}
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-muted lg:pb-1">
                {gate.hint}
              </p>
            </div>
          </div>
        </div>

        <ul
          aria-labelledby="property-type-heading"
          className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:grid-cols-4 lg:gap-6"
        >
          {OPTIONS.map((option, index) => {
            const copy = gate.options[option.key];

            return (
              <Reveal
                as="li"
                key={option.key}
                delay={index * 70}
                className="min-w-0 bg-alabaster"
              >
                <Link
                  href={`/${locale}/sell-property?type=${option.slug}`}
                  className="group relative flex h-full min-h-[20rem] flex-col overflow-hidden border border-forest/15 bg-alabaster p-5 transition-colors duration-500 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-terracotta sm:p-6 lg:min-h-[23rem] lg:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-terracotta transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />

                  <div className="flex items-center justify-between gap-4">
                    <span className="spec text-forest/45">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-forest/20 text-forest/65 transition-colors duration-300 group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-ivory group-focus-visible:border-terracotta group-focus-visible:bg-terracotta group-focus-visible:text-ivory">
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
                  </div>

                  <div className="my-6 flex min-h-[8.5rem] flex-1 items-center justify-center">
                    <div className="h-full w-full max-w-[15rem] text-forest/75 transition-transform duration-700 ease-out group-hover:-translate-y-1 group-focus-visible:-translate-y-1">
                      <PropertyElevation type={option.key} />
                    </div>
                  </div>

                  <div className="border-t border-forest/15 pt-4">
                    <h3 className="font-sans text-lg font-semibold leading-snug text-forest">
                      {copy.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {copy.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-forest/70 transition-colors duration-300 group-hover:text-terracotta-deep group-focus-visible:text-terracotta-deep">
                      {gate.select}
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1 group-focus-visible:translate-x-1"
                      >
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </ul>

        <div className="mt-6 flex items-center justify-between gap-4">
          <Annotation
            code="01—04"
            label={dict.annotations.residentialTypologies}
          />
          <span className="spec text-forest/35">
            {dict.frames.elevationScale}
          </span>
        </div>
      </Container>
    </section>
  );
}
