import Annotation from "@/components/ui/Annotation";
import Blueprint from "@/components/ui/Blueprint";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionIndex from "@/components/ui/SectionIndex";
import DossierPreview from "@/components/form/DossierPreview";
import { getInitialValues } from "@/lib/enquiry";

/**
 * 07 / The Property Dossier — introduces the six-step flow with a real,
 * non-interactive instance of the live document. The same component powers the
 * preview on the sell-property page, so the promise matches the product.
 */
export default function DossierIntro({ locale, dict }) {
  const dossier = dict.dossier;

  return (
    <section
      data-header-tone="dark"
      className="relative overflow-hidden border-y border-forest/10 bg-white py-20 lg:py-28"
    >
      <Container className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-6">
          <SectionIndex
            index="06"
            label={dict.sections.dossier}
            title={dossier.title}
            text={dossier.text}
          />

          <ul className="mt-9 border-t border-forest/15">
            {dossier.points.map((point, index) => (
              <li
                key={point}
                className="flex items-baseline gap-4 border-b border-forest/15 py-3.5"
              >
                <span className="spec text-terracotta-deep">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm text-forest">{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={`/${locale}/sell-property`} variant="accent">
              {dossier.primary}
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Button>
            <Button href={`/${locale}/how-it-works`} variant="outline">
              {dossier.secondary}
            </Button>
          </div>

          <p className="mt-5 text-xs leading-relaxed text-muted">
            {dossier.note}
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-md lg:ml-auto lg:mr-0">
            <Blueprint
              variant="detail"
              strokeWidth={0.9}
              className="absolute -left-20 -top-20 hidden w-52 text-forest/10 lg:block"
            />
            <DossierPreview
              values={getInitialValues(locale)}
              dict={dict}
              locale={locale}
              className="relative"
            />
            <div className="mt-3 flex items-center justify-between gap-4">
              <Annotation
                code={dict.annotations.codes.form}
                label={dict.annotations.propertyOverview}
              />
              <span className="spec text-muted/60">{dict.frames.dossier}</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
