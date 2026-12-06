import CtaBand from "@/components/home/CtaBand";
import Editorial from "@/components/home/Editorial";
import FaqPreview from "@/components/home/FaqPreview";
import Hero from "@/components/home/Hero";
import ProcessSteps from "@/components/home/ProcessSteps";
import PropertyTypes from "@/components/home/PropertyTypes";
import ValueProps from "@/components/home/ValueProps";
import WhyDirect from "@/components/home/WhyDirect";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildMetadata({ locale, page: "home" });
}

export default async function HomePage({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} dict={dict} />
      <ValueProps dict={dict} />
      <PropertyTypes dict={dict} />
      <WhyDirect dict={dict} />
      <ProcessSteps dict={dict} />
      <Editorial dict={dict} />
      <FaqPreview locale={locale} dict={dict} />
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}