import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ValueProps({ dict }) {
  const values = dict.values;

  return (
    <section className="bg-ivory py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow={values.eyebrow}
            title={values.title}
            text={values.text}
          />
        </div>

        <div className="lg:col-span-8 lg:pl-8">
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {values.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
                <div className="border-t border-forest/15 pt-5">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-lg text-gold-deep">
                      0{index + 1}
                    </span>
                    <h3 className="text-xl text-forest">{item.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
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