import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function CtaBand({ locale, dict }) {
  const cta = dict.ctaBand;

  return (
    <section className="relative overflow-hidden bg-forest text-ivory">
      <Image
        src="/images/building-corner.jpg"
        alt=""
        aria-hidden
        fill
        sizes="100vw"
        className="object-cover opacity-20"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-forest via-forest/95 to-forest/70"
      />

      <Container className="relative grid items-center gap-10 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <p className="eyebrow text-terracotta">{cta.eyebrow}</p>
          <h2 className="display-2 mt-5 text-ivory">{cta.title}</h2>
          <p className="lead mt-5 max-w-xl text-ivory/70">{cta.text}</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-stretch lg:pl-10">
          <Button href={`/${locale}/sell-property`} variant="accent" size="lg">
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
