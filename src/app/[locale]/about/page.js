import Image from "next/image";
import ClosingCta from "@/components/home/ClosingCta";
import PageHero from "@/components/layout/PageHero";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildMetadata({ locale, page: "about", path: "/about" });
}

export default async function AboutPage({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const page = dict.about;

  return (
    <>
      <PageHero
        eyebrow={page.hero.eyebrow}
        title={page.hero.title}
        text={page.hero.text}
      />

      <section className="bg-alabaster py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-stone">
              <Image
                src="/images/interior-living.jpg"
                alt={page.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 lg:pt-2">
            <p className="eyebrow">{dict.values.eyebrow}</p>
            <h2 className="display-2 mt-5 text-forest">{page.approach.title}</h2>
            <p className="lead mt-5 text-muted">{page.approach.text}</p>

            <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {page.approach.points.map((point, index) => (
                <Reveal key={point.title} delay={index * 50}>
                  <div className="border-t border-forest/15 pt-4">
                    <h3 className="text-lg text-forest">{point.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {point.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-forest py-16 text-ivory lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-terracotta">{page.hero.eyebrow}</p>
            <h2 className="display-2 mt-5 text-ivory">{page.ethics.title}</h2>
          </div>
          <ul className="lg:col-span-8">
            {page.ethics.points.map((point) => (
              <li
                key={point}
                className="flex gap-4 border-t border-ivory/15 py-6 text-sm leading-relaxed text-ivory/75 last:border-b"
              >
                <span
                  aria-hidden
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-terracotta"
                />
                {point}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ClosingCta locale={locale} dict={dict} />
    </>
  );
}