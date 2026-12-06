import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/lib/seo";

export const instant = false;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildMetadata({ locale, page: "privacy", path: "/privacy" });
}

export default async function PrivacyPage({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const page = dict.privacy;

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

            <div className="mt-10 space-y-10">
              {page.sections.map((section) => (
                <section key={section.title}>
                  <h2 className="text-xl text-forest sm:text-2xl">
                    {section.title}
                  </h2>
                  <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}