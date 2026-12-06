import CtaBand from "@/components/home/CtaBand";
import Container from "@/components/ui/Container";
import PageHero from "@/components/layout/PageHero";
import Reveal from "@/components/ui/Reveal";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/lib/seo";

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
        image="/images/building-corner.jpg"
        imageAlt=""
      />

      <section className="bg-ivory py-16 lg:py-24">
        <Container>
          <h2 className="text-2xl text-forest sm:text-3xl">
            {page.detailTitle}
          </h2>

          <ol className="mt-10 border-t border-forest/15">
            {page.steps.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 50}>
                <div className="grid gap-4 border-b border-forest/15 py-9 lg:grid-cols-12 lg:items-start lg:gap-6">
                  <div className="lg:col-span-2">
                    <span className="font-serif text-4xl text-gold/60">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="text-2xl text-forest">{step.title}</h3>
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

          <div className="mt-12 grid gap-6 border border-forest/15 bg-ivory-dim/60 p-7 sm:p-9 lg:grid-cols-12">
            <h2 className="text-lg text-forest lg:col-span-3">
              {page.disclaimerTitle}
            </h2>
            <p className="text-sm leading-relaxed text-muted lg:col-span-9">
              {page.disclaimer}
            </p>
          </div>
        </Container>
      </section>

      <CtaBand locale={locale} dict={dict} />
    </>
  );
}