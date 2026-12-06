import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function PropertyTypes({ dict }) {
  const types = dict.types;

  return (
    <section className="border-y border-forest/10 bg-stone py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={types.eyebrow}
            title={types.title}
            text={types.text}
            className="lg:max-w-3xl"
          />
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5" as="div">
            <div className="relative aspect-[4/5] overflow-hidden bg-forest/5">
              <Image
                src="/images/building-facade.jpg"
                alt={dict.hero.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <p className="label mt-4 text-muted">{dict.hero.caption}</p>
          </Reveal>

          <div className="lg:col-span-7">
            <ul className="border-b border-forest/15">
              {types.items.map((item, index) => (
                <li key={item.name} className="border-t border-forest/15">
                  <div className="grid grid-cols-[2.25rem_1fr] items-start gap-4 py-5 transition-colors duration-300 hover:bg-white/60 sm:grid-cols-[3rem_1fr] sm:px-3">
                    <span className="pt-1 font-serif text-sm text-terracotta">
                      0{index + 1}
                    </span>
                    <div className="sm:flex sm:items-baseline sm:justify-between sm:gap-6">
                      <h3 className="heading-3 text-forest">{item.name}</h3>
                      <p className="mt-1 text-sm text-muted sm:mt-0 sm:max-w-[22rem] sm:text-right">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
