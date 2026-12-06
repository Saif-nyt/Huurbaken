import Link from "next/link";
import Annotation from "@/components/ui/Annotation";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionIndex from "@/components/ui/SectionIndex";
import { cn } from "@/lib/utils";
import PropertyElevation from "./PropertyElevation";

/**
 * 03 / The property index.
 *
 * A typology reference, deliberately not a listing grid. The illustrations are
 * large enough to read as architectural studies and each row is a direct route
 * into the dossier with the matching API value preselected.
 */

const TYPES = [
  { key: "apartment", slug: "apartment" },
  { key: "house", slug: "house" },
  { key: "multi_family", slug: "multi-family" },
  { key: "mixed_use", slug: "mixed-use" },
];

export default function PropertyIndex({ locale, dict }) {
  const copy = dict.propertyIndex;

  return (
    <section
      id="property-index"
      data-header-tone="dark"
      className="border-y border-forest/10 bg-stone py-20 lg:py-28"
    >
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionIndex
            index="03"
            label={copy.label}
            title={copy.title}
            text={copy.text}
            className="lg:max-w-3xl"
          />
          <Annotation
            code={dict.annotations.codes.index}
            label={dict.annotations.buildingTypology}
            className="lg:pb-1"
          />
        </div>

        <div className="mt-12 border-t border-forest/20">
          {TYPES.map((type, index) => {
            const category = copy.categories[type.key];
            const even = index % 2 === 0;

            return (
              <Reveal key={type.key} delay={index * 50}>
                <Link
                  href={`/${locale}/sell-property?type=${type.slug}`}
                  className="group relative grid gap-7 border-b border-forest/20 py-8 transition-colors duration-500 hover:bg-alabaster/55 focus-visible:bg-alabaster/70 lg:min-h-[23rem] lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-10"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-px w-0 bg-terracotta transition-[width] duration-700 ease-out group-hover:w-full group-focus-visible:w-full"
                  />

                  <div
                    className={cn(
                      "lg:row-start-1",
                      even
                        ? "lg:col-span-7 lg:col-start-1"
                        : "lg:col-span-7 lg:col-start-6",
                    )}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="spec text-terracotta-ink">
                        Typology / {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="spec hidden text-forest/35 sm:block">
                        {dict.annotations.residentialBerlin}
                      </span>
                    </div>
                    <div className="mt-2 h-44 w-full text-forest/75 transition-colors duration-500 group-hover:text-forest sm:h-56 lg:h-60">
                      <PropertyElevation type={type.key} />
                    </div>
                    <div
                      aria-hidden="true"
                      className="mt-1 flex items-center justify-between border-t border-forest/10 pt-2 text-forest/25"
                    >
                      <span className="spec">0.00</span>
                      <span className="h-px flex-1 mx-3 bg-forest/10" />
                      <span className="spec">10.00 m</span>
                    </div>
                  </div>

                  <div
                    className={cn(
                      "lg:row-start-1",
                      even
                        ? "lg:col-span-4 lg:col-start-9"
                        : "lg:col-span-4 lg:col-start-1",
                    )}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif text-2xl leading-none text-terracotta-ink">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="spec text-forest/40">
                        {copy.indexLabel}
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-3xl leading-tight text-forest lg:text-4xl">
                      {category.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-forest/80">
                      {category.description}
                    </p>
                    <p className="mt-3 border-t border-forest/15 pt-3 text-sm leading-relaxed text-muted">
                      {category.detail}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-forest/70 transition-colors duration-300 group-hover:text-terracotta-deep group-focus-visible:text-terracotta-deep">
                      {copy.view}
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5"
                      >
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-5 max-w-3xl text-xs leading-relaxed text-muted">
          {copy.note}
        </p>
      </Container>
    </section>
  );
}
