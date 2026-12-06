import ClosingCta from "@/components/home/ClosingCta";
import DossierIntro from "@/components/home/DossierIntro";
import FaqPreview from "@/components/home/FaqPreview";
import Hero from "@/components/home/Hero";
import Journey from "@/components/home/Journey";
import PropertyTypeGate from "@/components/home/PropertyTypeGate";
import Perspective from "@/components/home/Perspective";
import ScrollStory from "@/components/home/ScrollStory";
import WhyHuurbaken from "@/components/home/WhyHuurbaken";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/lib/seo";

// The locale segment is resolved from params on the server; opt out of the
// instant-navigation shell validation for this fully static route.
export const instant = false;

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
      <PropertyTypeGate locale={locale} dict={dict} />
      <Perspective dict={dict} />
      {/* 03 / The process. Replaces the former property-index block above 04. */}
      <Journey dict={dict} />
      <ScrollStory dict={dict} />
      <WhyHuurbaken dict={dict} />
      <DossierIntro locale={locale} dict={dict} />
      <FaqPreview locale={locale} dict={dict} />
      <ClosingCta locale={locale} dict={dict} />
    </>
  );
}
