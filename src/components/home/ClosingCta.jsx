import Blueprint from "@/components/ui/Blueprint";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionIndex from "@/components/ui/SectionIndex";

/**
 * 08 / The next chapter — the closing forest band. Architectural linework
 * replaces photography here: the last impression should be drawn, not staged.
 */
export default function ClosingCta({ locale, dict }) {
  const cta = dict.ctaBand;

  return (
    <section className="relative overflow-hidden bg-forest text-ivory">
      <div
        aria-hidden
        className="grid-lines pointer-events-none absolute inset-0 opacity-25"
      />
      <Blueprint
        variant="elevation"
        strokeWidth={0.9}
        className="pointer-events-none absolute -right-24 top-1/2 hidden w-[36rem] -translate-y-1/2 text-ivory/15 lg:block"
      />

      <Container className="relative py-20 lg:py-28">
        <div className="max-w-3xl">
          <SectionIndex index="08" label={dict.sections.closing} tone="light" />

          <h2 className="display-2 mt-8 text-ivory">{cta.title}</h2>
          <p className="lead mt-5 max-w-xl text-ivory/70">{cta.text}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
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
      </Container>
    </section>
  );
}
