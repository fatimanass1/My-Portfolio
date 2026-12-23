import { getLocale, getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
import { localeHome } from "@/i18n/routing";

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
      "@id": `${siteConfig.url}/#person`,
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

  return (
    <script
      type="application/ld+json"
      // "<" is escaped so no text can ever close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
