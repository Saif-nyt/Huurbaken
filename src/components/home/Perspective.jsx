import Container from "@/components/ui/Container";
import Frame from "@/components/ui/Frame";
import Reveal from "@/components/ui/Reveal";
import SectionIndex from "@/components/ui/SectionIndex";

/**
 * 02 / Our perspective — the editorial position. A four-point argument sits on
 * the left, a framed interior study and a single pull-quote on the right. No
 * cards, no icon grid: just type, rules and one photograph.
 */
export default function Perspective({ dict }) {
  const values = dict.values;
  const editorial = dict.editorial;

  return (
    <section
      data-header-tone="dark"
      className="bg-alabaster py-20 lg:py-28"
    >
      <Container>
        <SectionIndex
          index="02"
          label={dict.sections.perspective}
          title={values.title}
          text={values.text}
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {values.items.map((item, index) => (
                <Reveal key={item.title} delay={index * 60}>
                  <div className="border-t border-forest/15 pt-5">
                    <span className="spec text-terracotta-deep">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 heading-3 text-forest">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:pl-6">
            <Reveal delay={120}>
              <Frame
                src="/images/interior-living.jpg"
                alt={editorial.imageAlt}
                label={dict.frames.perspective}
                meta={dict.frames.meta}
                ratio="aspect-[4/5]"
                sizes="(max-width: 1024px) 100vw, 38vw"
              />
            </Reveal>

            <Reveal delay={180}>
              <blockquote className="mt-8 flex gap-3 border-l border-terracotta/60 pl-5 font-serif text-xl italic leading-snug text-forest/85">
                <span aria-hidden className="not-italic text-terracotta">
                  —
                </span>
                {editorial.quote}
              </blockquote>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
