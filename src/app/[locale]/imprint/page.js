import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/lib/seo";

export const instant = false;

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

      <section className="bg-alabaster py-14 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <p className="label text-muted">{page.hero.title}</p>
          </aside>

          <div className="lg:col-span-8">
            <p className="border-l-2 border-terracotta bg-stone/70 px-5 py-4 text-sm leading-relaxed text-muted">
              {page.notice}
            </p>

            <dl className="mt-10 divide-y divide-forest/15 border-y border-forest/15">
              {page.sections.map((section) => (
                <div
                  key={section.title}
                  className="grid gap-2 py-6 sm:grid-cols-[12rem_1fr] sm:gap-6"
                >
                  <dt className="text-base text-forest sm:text-lg">
                    {section.title}
                  </dt>
                  <dd className="whitespace-pre-line text-sm leading-relaxed text-muted">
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