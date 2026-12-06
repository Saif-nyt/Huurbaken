import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function WhyDirect({ dict }) {
  const why = dict.why;

  return (
    <section className="bg-forest py-20 text-ivory lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={why.eyebrow}
            title={why.title}
            text={why.text}
            tone="light"
          />
        </div>

        <div className="lg:col-span-7">
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {why.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 50}>
                <div className="border-t border-ivory/15 pt-5">
                  <span className="font-serif text-sm text-gold">
                    0{index + 1}
                  </span>
                  <h3 className="mt-2 text-xl text-ivory">{item.title}</h3>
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