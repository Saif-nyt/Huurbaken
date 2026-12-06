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

      <section className="bg-ivory">
        <Container className="grid gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <aside className="lg:col-span-4">
            <ol className="space-y-7">
              {t.steps.map((entry) => (
                <li key={entry.n} className="flex gap-4">
                  <span className="font-serif text-2xl leading-none text-gold/70">
                    {entry.n}
                  </span>
                  <div>
                    <h2 className="text-lg text-forest">{entry.title}</h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {entry.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-9 border-t border-forest/15 pt-6">
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted">
                {dict.hero.trust.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span aria-hidden className="h-1 w-1 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-muted">
                {t.asidePrivacy}{" "}
                <Link
                  href={`/${locale}/privacy`}
                  className="text-forest underline underline-offset-2 hover:text-gold-deep"
                >
                  {t.privacyLink}
                </Link>
              </p>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <EnquiryForm locale={locale} dict={dict} />
          </div>
        </Container>
      </section>
    </>
  );
}