import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionIndex from "@/components/ui/SectionIndex";

export default function FaqPreview({ locale, dict }) {
  const preview = dict.faqPreview;

  return (
    <section
      data-header-tone="dark"
      className="border-t border-forest/10 bg-stone py-20 lg:py-28"
    >
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionIndex
              index="07"
              label={dict.sections.faq}
              title={preview.title}
              text={preview.text}
            />
            <Button href={`/${locale}/faq`} variant="outline" className="mt-8">
              {dict.cta.viewFaq}
            </Button>
          </div>
        </div>

        <div className="lg:col-span-8">
          <Accordion items={dict.faq.items.slice(0, 4)} idPrefix="home-faq" />
        </div>
      </Container>
    </section>
  );
}
