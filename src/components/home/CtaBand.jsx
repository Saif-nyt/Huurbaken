import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function CtaBand({ locale, dict }) {
  const cta = dict.ctaBand;

  return (
    <section className="bg-forest text-ivory">
      <Container className="grid items-center gap-10 border-t border-gold/25 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-8">
          <p className="eyebrow text-gold">{cta.eyebrow}</p>
          <h2 className="mt-4 text-3xl text-ivory sm:text-4xl lg:text-[3rem]">
            {cta.title}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/70 sm:text-base">
            {cta.text}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
          <Button href={`/${locale}/sell-property`} variant="gold" size="lg">
            {cta.primary}
          </Button>
          <Button href={`/${locale}/faq`} variant="outlineLight" size="lg">
            {cta.secondary}
          </Button>
        </div>
      </Container>
    </section>
  );
}