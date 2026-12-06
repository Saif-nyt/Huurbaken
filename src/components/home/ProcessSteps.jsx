import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ProcessSteps({ dict }) {
  const process = dict.process;

  return (
    <section className="bg-ivory py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow={process.eyebrow}
          title={process.title}
          text={process.text}
        />

        <ol className="mt-14 grid gap-8 md:grid-cols-5 md:gap-4">
          {process.steps.map((step, index) => (
            <Reveal as="li" key={step.title} delay={index * 70}>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 font-serif text-lg text-gold-deep">
                  {index + 1}
                </span>
                {index < process.steps.length - 1 && (
                  <span aria-hidden className="hidden h-px flex-1 bg-forest/15 md:block" />
                )}
              </div>
              <h3 className="mt-5 text-lg text-forest">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.text}
              </p>
            </Reveal>
          ))}
        </ol>

        <p className="mt-12 border-t border-forest/15 pt-6 text-xs leading-relaxed text-muted">
          {process.note}
        </p>
      </Container>
    </section>
  );
}