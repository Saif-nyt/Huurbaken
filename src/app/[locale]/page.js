import ClosingCta from "@/components/home/ClosingCta";
import DossierIntro from "@/components/home/DossierIntro";
import FaqPreview from "@/components/home/FaqPreview";
import Hero from "@/components/home/Hero";
import Journey from "@/components/home/Journey";
import Perspective from "@/components/home/Perspective";
import TypeMosaic from "@/components/home/TypeMosaic";
import WhyHuurbaken from "@/components/home/WhyHuurbaken";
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
      <Perspective dict={dict} />
      <Journey dict={dict} />
      <TypeMosaic dict={dict} />
      <WhyHuurbaken dict={dict} />
      <DossierIntro locale={locale} dict={dict} />
      <FaqPreview locale={locale} dict={dict} />
      <ClosingCta locale={locale} dict={dict} />
    </>
  );
}
