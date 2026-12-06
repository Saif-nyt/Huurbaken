import SellExperience from "@/components/form/SellExperience";
import { resolveDossierPropertyType } from "@/lib/constants";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/lib/seo";

export const instant = false;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return buildMetadata({ locale, page: "sell", path: "/sell-property" });
}

export default async function SellPropertyPage({ params, searchParams }) {
  const { locale } = await params;
  const query = await searchParams;
  const initialPropertyType = resolveDossierPropertyType(query?.type);
  const dict = getDictionary(locale);

  return (
    <SellExperience
      locale={locale}
      dict={dict}
      initialPropertyType={initialPropertyType}
    />
  );
}
