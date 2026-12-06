import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionIndex from "@/components/ui/SectionIndex";

/**
 * 06 / Why Huurbaken — purely typographic. Large outlined numerals, hairline
 * rules and a single column of reasons. Deliberately no cards or icons.
 */
export default function WhyHuurbaken({ dict }) {
  const why = dict.why;

  return (
    <section
      data-header-tone="dark"
      className="bg-alabaster py-20 lg:py-28"
    >
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionIndex
              index="05"
              label={dict.sections.why}
              title={why.title}
              text={why.text}
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <ul className="border-t border-forest/20">
            {why.items.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 45}>
                <div className="group grid grid-cols-[2.75rem_1fr] gap-5 border-b border-forest/15 py-5 sm:grid-cols-[4rem_1fr] sm:gap-6">
                  <span className="font-serif text-3xl leading-none text-forest/20 transition-colors duration-300 group-hover:text-terracotta sm:text-4xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-lg leading-snug text-forest sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted sm:max-w-lg">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
