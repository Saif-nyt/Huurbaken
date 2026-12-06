import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ProcessSteps({ dict }) {
  const process = dict.process;

  return (
    <section className="bg-alabaster py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow={process.eyebrow}
          title={process.title}
          text={process.text}
        />

        <ol className="mt-16 grid gap-px overflow-hidden border border-forest/10 bg-forest/10 md:grid-cols-5">
          {process.steps.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 70}>
              <div className="flex h-full flex-col bg-alabaster p-6 lg:p-7">
                <span className="font-serif text-3xl text-terracotta/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 text-lg text-forest">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.text}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <p className="mt-10 border-t border-forest/15 pt-6 text-xs leading-relaxed text-muted">
          {process.note}
        </p>
      </Container>
    </section>
  );
}
