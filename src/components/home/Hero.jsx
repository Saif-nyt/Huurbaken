import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function Hero({ locale, dict }) {
  const hero = dict.hero;

  return (
    <section className="relative isolate overflow-hidden bg-forest-deep text-ivory">
      {/* Full-bleed architectural photography */}
      <Image
        src="/images/hero.jpg"
        alt={hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[60%_center]"
      />

      {/* Layered scrims keep the type crisp without flattening the image */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-deep via-forest-deep/85 to-forest-deep/20"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-deep/90 via-transparent to-forest-deep/40"
      />

      <Container className="relative flex min-h-[82vh] flex-col justify-end pb-14 pt-28 sm:pb-20 lg:min-h-[88vh] lg:pb-24 lg:pt-36">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7 xl:col-span-6">
            <p className="eyebrow text-terracotta">{hero.eyebrow}</p>

            <h1 className="display-1 mt-6 max-w-[15ch] text-ivory">
              {hero.title}
            </h1>

            <p className="lead mt-7 max-w-xl text-ivory/75">{hero.text}</p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                href={`/${locale}/sell-property`}
                variant="accent"
                size="lg"
              >
                {hero.primary}
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Button>
              <Button
                href={`/${locale}/how-it-works`}
                variant="outlineLight"
                size="lg"
              >
                {hero.secondary}
              </Button>
            </div>

            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
              {hero.trust.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-ivory/65"
                >
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Editorial caption block, bottom-right on wide screens */}
          <div className="lg:col-span-5 lg:justify-self-end xl:col-span-6">
            <div className="max-w-xs border-l border-ivory/20 pl-5">
              <p className="label text-ivory/50">{hero.caption}</p>
              <div className="mt-4 h-px w-16 bg-terracotta" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
