import Annotation from "@/components/ui/Annotation";
import Blueprint from "@/components/ui/Blueprint";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionIndex from "@/components/ui/SectionIndex";

/**
 * 08 / The next chapter — the closing forest band. Architectural linework
 * replaces photography here: the last impression should be drawn, not staged.
 */
export default function ClosingCta({ locale, dict, index = "08", label }) {
  const cta = dict.ctaBand;

  return (
    <section
      data-header-tone="light"
      className="relative overflow-hidden bg-forest text-ivory"
      style={{ paddingBlock: "clamp(5.5rem, 9vw, 9.5rem)" }}
    >
      <div
        aria-hidden
        className="grid-lines pointer-events-none absolute inset-0 opacity-25"
      />
      <Blueprint
        variant="elevation"
        strokeWidth={0.9}
        className="pointer-events-none absolute -right-24 top-1/2 hidden w-[40rem] -translate-y-1/2 text-ivory/15 lg:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 h-full w-px bg-ivory/10"
      />

      <Container className="relative grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          {index ? (
            <SectionIndex index={index} label={label ?? dict.sections.closing} tone="light" />
          ) : null}

          <h2 className="display-1 mt-9 max-w-[13ch] text-ivory">
            {cta.title}
          </h2>
          <p className="lead mt-7 max-w-xl text-ivory/70">{cta.text}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button
              href={`/${locale}/sell-property`}
              variant="accent"
              size="lg"
            >
              {cta.primary}
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Button>
            <Button href={`/${locale}/faq`} variant="outlineLight" size="lg">
              {cta.secondary}
            </Button>
          </div>
        </div>

        <div className="hidden lg:col-span-4 lg:block">
          <div className="border-l border-ivory/20 pl-6">
            <Annotation
              tone="light"
              code={dict.annotations.codes.chapter}
              label={dict.annotations.residentialTypologies}
            />
            <p className="mt-4 spec text-ivory/65">{cta.eyebrow}</p>
            <p className="mt-4 font-serif text-xl italic leading-snug text-ivory/70">
              &ldquo;{dict.editorial.quote}&rdquo;
            </p>
            <div className="mt-6 h-px w-16 bg-terracotta" />
          </div>
        </div>
      </Container>
    </section>
  );
}
