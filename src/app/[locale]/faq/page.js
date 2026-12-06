import Link from "next/link";
import ClosingCta from "@/components/home/ClosingCta";
import PageHero from "@/components/layout/PageHero";
import Accordion from "@/components/ui/Accordion";
import Container from "@/components/ui/Container";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/lib/seo";

export const instant = false;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildMetadata({ locale, page: "faq", path: "/faq" });
}

export default async function FaqPage({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const page = dict.faq;

  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        text={page.hero.text}
      />

      <section className="bg-alabaster py-16 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <h2 className="font-serif text-2xl leading-tight text-forest">
                {dict.faqPreview.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {dict.faqPreview.text}
              </p>
              <Link
                href={`/${locale}/contact`}
                className="link-underline mt-6 inline-block text-sm font-medium text-forest"
              >
                {dict.nav.contact} →
              </Link>
            </div>
          </div>
          <div className="lg:col-span-9">
            <Accordion items={page.items} idPrefix="faq-page" />
          </div>
        </Container>
      </section>

      <ClosingCta locale={locale} dict={dict} index={null} />
    </>
  );
}