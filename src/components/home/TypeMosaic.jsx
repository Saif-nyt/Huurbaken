import Container from "@/components/ui/Container";
import Frame from "@/components/ui/Frame";
import Reveal from "@/components/ui/Reveal";
import SectionIndex from "@/components/ui/SectionIndex";

/**
 * 03 / The property — an asymmetric image mosaic with editorial captions,
 * followed by a compact register of the property types we assess. The images
 * are treated as surveyed studies, not decoration.
 *
 * Restored from the previous committed implementation (9e28019) at the
 * request of the client. Only the section numeral follows the current order.
 */
export default function TypeMosaic({ dict }) {
  const types = dict.types;

  return (
    <section className="border-y border-forest/10 bg-stone py-20 lg:py-28">
      <Container>
        <SectionIndex
          index="03"
          label={dict.sections.types}
          title={types.title}
          text={types.text}
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-12 lg:gap-5">
          <Reveal className="lg:col-span-7">
            <Frame
              src="/images/facade-balconies.jpg"
              alt={types.imageAlt}
              label={dict.frames.typesA}
              meta="01"
              ratio="aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5]"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          </Reveal>

          <div className="grid gap-4 lg:col-span-5 lg:gap-5">
            <Reveal delay={80}>
              <Frame
                src="/images/apartment-altbau.jpg"
                alt={types.imageAltSecondary}
                label={dict.frames.typesB}
                meta="02"
                ratio="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 38vw"
              />
            </Reveal>
            <Reveal delay={140}>
              <Frame
                src="/images/apartment-modern.jpg"
                alt={dict.editorial.imageAlt}
                label={dict.frames.typesC}
                meta="03"
                ratio="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 38vw"
              />
            </Reveal>
          </div>
        </div>

        <ul className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {types.items.map((item, index) => (
            <Reveal as="li" key={item.name} delay={index * 45}>
              <div className="border-t border-forest/15 py-5">
                <div className="flex items-baseline gap-3">
                  <span className="spec text-terracotta-deep">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-base font-semibold text-forest">
                    {item.name}
                  </h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
