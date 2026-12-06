import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildMetadata({ locale, page: "imprint", path: "/imprint" });
}

export default async function ImprintPage({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const page = dict.imprint;

  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        text={page.hero.text}
      />

      <section className="bg-ivory py-14 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-4">
            <p className="border-l-2 border-gold bg-ivory-dim/60 px-5 py-4 text-sm leading-relaxed text-muted">
              {page.notice}
            </p>

            <dl className="mt-10 space-y-8">
              {page.sections.map((section) => (
                <div key={section.title}>
                  <dt className="text-xl text-forest sm:text-2xl">
                    {section.title}
                  </dt>
                  <dd className="mt-2 whitespace-pre-line text-sm leading-relaxed text-muted">
                    {section.body}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>
    </>
  );
}