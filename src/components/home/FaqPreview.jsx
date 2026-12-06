import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function FaqPreview({ locale, dict }) {
  const preview = dict.faqPreview;

  return (
    <section className="bg-ivory-dim/70 py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow={preview.eyebrow}
            title={preview.title}
            text={preview.text}
          />
          <Button
            href={`/${locale}/faq`}
            variant="outline"
            className="mt-8"
          >
            {dict.cta.viewFaq}
          </Button>
        </div>

        <div className="lg:col-span-8">
          <Accordion items={dict.faq.items.slice(0, 4)} idPrefix="home-faq" />
        </div>
      </Container>
    </section>
  );
}