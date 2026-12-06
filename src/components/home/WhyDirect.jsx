import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function WhyDirect({ dict }) {
  const why = dict.why;

  return (
    <section className="relative overflow-hidden bg-forest py-20 text-ivory lg:py-28">
      <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 opacity-40" />
      <Container className="relative grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={why.eyebrow}
            title={why.title}
            text={why.text}
            tone="light"
          />
        </div>

        <div className="lg:col-span-7">
          <div className="grid border-t border-ivory/15 sm:grid-cols-2">
            {why.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 50}>
                <div className="h-full border-b border-ivory/15 py-6 sm:pr-8 sm:odd:border-r sm:odd:border-ivory/15 sm:odd:pr-8 sm:even:pl-8">
                  <span className="font-serif text-sm text-terracotta">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 text-lg text-ivory">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory/65">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
