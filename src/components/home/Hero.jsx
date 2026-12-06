import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function Hero({ locale, dict }) {
  const hero = dict.hero;

  return (
    <section className="relative overflow-hidden bg-forest text-ivory">
      <Container className="grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="lg:col-span-6">
          <p className="eyebrow text-gold">{hero.eyebrow}</p>
          <h1 className="mt-6 text-[2.55rem] leading-[1.03] text-ivory sm:text-6xl lg:text-[3.9rem] xl:text-[4.4rem]">
            {hero.title}
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-ivory/70 sm:text-lg">
            {hero.text}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={`/${locale}/sell-property`} variant="gold" size="lg">
              {hero.primary}
            </Button>
            <Button
              href={`/${locale}/how-it-works`}
              variant="outlineLight"
              size="lg"
            >
              {hero.secondary}
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-ivory/55">
            {hero.trust.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden className="h-1 w-1 rounded-full bg-gold" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 lg:pl-4">
          <div className="relative">
            <div
              aria-hidden
              className="absolute -left-3 -top-3 hidden h-full w-full border border-ivory/15 lg:block"
            />
            <div className="relative aspect-[4/3] overflow-hidden bg-forest-deep sm:aspect-[16/10] lg:aspect-[5/6]">
              <Image
                src="/images/hero.jpg"
                alt={hero.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="mt-4 text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-ivory/45">
              {hero.caption}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}