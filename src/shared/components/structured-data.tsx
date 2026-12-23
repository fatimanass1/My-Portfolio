import { getLocale, getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
import { localeHome } from "@/i18n/routing";
import { JsonLd } from "./json-ld";

/** The one id for Fatima in the structured data: other pages point to it as the author. */
export const personId = `${siteConfig.url}/#person`;

/** schema.org data (JSON-LD): tells search engines who this page is about and which profiles are the same person. */
export async function StructuredData() {
  const [t, locale] = await Promise.all([getTranslations("common"), getLocale()]);
  const { profile, socials } = siteConfig;
  const url = new URL(localeHome(locale), siteConfig.url).href;

  const data = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    name: t("meta.title"),
    inLanguage: locale,
    mainEntity: {
      "@type": "Person",
      "@id": personId,
      name: t("name"),
      alternateName: Object.values(profile.names).filter((name) => name !== t("name")),
      jobTitle: t("role"),
      description: t("meta.description"),
      url: siteConfig.url,
      sameAs: [socials.linkedin.url, socials.github.url],
      worksFor: { "@type": "Organization", name: profile.employer },
      alumniOf: { "@type": "CollegeOrUniversity", name: profile.university },
      address: { "@type": "PostalAddress", addressLocality: profile.city, addressCountry: profile.country },
      knowsAbout: profile.skills,
    },
  };

  return <JsonLd data={data} />;
}
