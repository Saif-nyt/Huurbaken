import Link from "next/link";
import ContactForm from "@/components/form/ContactForm";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/lib/seo";

export const instant = false;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildMetadata({ locale, page: "contact", path: "/contact" });
}

export default async function ContactPage({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const page = dict.contact;

  const details = [
    { label: page.addressLabel, value: page.placeholder },
    { label: page.emailLabel, value: page.placeholder },
    { label: page.phoneLabel, value: page.placeholder },
    { label: page.hoursLabel, value: page.hoursValue },
  ];

  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        text={page.hero.text}
      />

      <section className="bg-alabaster">
        <Container className="grid gap-10 py-14 lg:grid-cols-12 lg:gap-14 lg:py-20">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 className="display-2 text-forest">{page.infoTitle}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {page.infoNote}
              </p>

              <dl className="mt-8 border-t border-forest/15">
                {details.map((item) => (
                  <div
                    key={item.label}
                    className="border-b border-forest/15 py-4"
                  >
                    <dt className="label text-muted">{item.label}</dt>
                    <dd className="mt-1 text-sm text-forest">{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 bg-forest p-6 text-ivory">
                <p className="text-sm text-ivory/75">{page.sellInstead}</p>
                <Link
                  href={`/${locale}/sell-property`}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-ivory transition-colors hover:text-terracotta"
                >
                  {page.sellCta}
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ContactForm dict={dict} locale={locale} />
          </div>
        </Container>
      </section>
    </>
  );
}