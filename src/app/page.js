import { redirect } from "next/navigation";
import { defaultLocale } from "@/i18n/config";

// The proxy redirects "/" to the remembered locale before this runs. This is a
// fallback for environments where the proxy is bypassed.
export default function RootPage() {
  redirect(`/${defaultLocale}`);
}