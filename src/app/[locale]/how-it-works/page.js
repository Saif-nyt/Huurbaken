import ClosingCta from "@/components/home/ClosingCta";
import Annotation from "@/components/ui/Annotation";
import Container from "@/components/ui/Container";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/lib/seo";

export const instant = false;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildMetadata({ locale, page: "howItWorks", path: "/how-it-works" });
}

export default async function HowItWorksPage({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const page = dict.howItWorks;

  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        text={page.hero.text}
        image="/images/apartment-altbau.jpg"
        imageAlt={page.hero.imageAlt}
      />

      <section className="bg-alabaster py-16 lg:py-24">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Annotation
                code={dict.annotations.codes.process}
                label={dict.annotations.architecturalProfile}
              />
              <h2 className="display-2 mt-4 max-w-xl text-forest">
                {page.detailTitle}
              </h2>
            </div>
            <span aria-hidden className="hidden h-px flex-1 bg-forest/15 sm:block" />
          </div>

          <ol className="mt-12">
            {page.steps.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 50}>
                <div className="grid gap-4 border-t border-forest/15 py-9 last:border-b lg:grid-cols-12 lg:items-start lg:gap-8">
                  <div className="lg:col-span-2">
                    <span className="font-serif text-4xl text-terracotta/75">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="heading-3 text-forest">{step.title}</h3>
                  </div>
                  <div className="lg:col-span-6">
                    <p className="text-sm leading-relaxed text-muted sm:text-base">
                      {step.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>

          <div className="mt-12 grid gap-6 border border-forest/15 bg-stone p-7 sm:p-9 lg:grid-cols-12">
            <h2 className="text-lg text-forest lg:col-span-3">
              {page.disclaimerTitle}
            </h2>
            <p className="text-sm leading-relaxed text-muted lg:col-span-9">
              {page.disclaimer}
            </p>
          </div>
        </Container>
      </section>

      <ClosingCta locale={locale} dict={dict} index={null} />
    </>
  );
}