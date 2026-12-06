import Link from "next/link";
import ContactForm from "@/components/form/ContactForm";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/lib/seo";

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

      <section className="bg-ivory">
        <Container className="grid gap-10 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="lg:col-span-4">
            <h2 className="text-2xl text-forest">{page.infoTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {page.infoNote}
            </p>

            <dl className="mt-8 space-y-5 border-t border-forest/15 pt-6">
              {details.map((item) => (
                <div key={item.label}>
                  <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm text-forest">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-9 border-t border-forest/15 pt-6">
              <p className="text-sm text-muted">{page.sellInstead}</p>
              <Link
                href={`/${locale}/sell-property`}
                className="link-underline mt-2 inline-block text-sm font-medium text-forest"
              >
                {page.sellCta} →
              </Link>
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