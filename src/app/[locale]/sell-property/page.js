import Link from "next/link";
import EnquiryForm from "@/components/form/EnquiryForm";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildMetadata({ locale, page: "sell", path: "/sell-property" });
}

export default async function SellPropertyPage({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const t = dict.sell;

  return (
    <>
      <PageHero
        eyebrow={t.hero.eyebrow}
        title={t.hero.title}
        text={t.hero.text}
      />

      <section className="bg-alabaster">
        <Container className="py-14 lg:py-20">
          <div className="mb-10 grid gap-6 border-b border-forest/15 pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="spec text-terracotta-deep">{t.panel.kicker}</p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                {t.introText}
              </p>
            </div>

            <div className="lg:col-span-5 lg:pl-10">
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {dict.hero.trust.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted"
                  >
                    <span
                      aria-hidden
                      className="h-1 w-1 rounded-full bg-terracotta"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-muted">
                {t.asidePrivacy}{" "}
                <Link
                  href={`/${locale}/privacy`}
                  className="text-forest underline underline-offset-2 hover:text-terracotta-deep"
                >
                  {t.privacyLink}
                </Link>
              </p>
            </div>
          </div>

          <EnquiryForm locale={locale} dict={dict} />
        </Container>
      </section>
    </>
  );
}
