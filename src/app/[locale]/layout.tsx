import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { fontVariables } from "@/config/fonts";
import { siteConfig } from "@/config/site";
import { UmamiScript } from "@/features/analytics";
import { clientNamespaces } from "@/i18n/messages";
import { isRtl, routing } from "@/i18n/routing";
import { BootScript } from "@/shared/components/boot-script";
import { RootState } from "@/shared/components/root-state";
import "@/styles/globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: hasLocale(routing.locales, locale) ? locale : "en", namespace: "common" });
  const title = t("meta.title");
  const description = t("meta.description");

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", ar: "/ar", "x-default": "/en" },
    },
    openGraph: {
      type: "website",
      url: `/${locale}`,
      title,
      description,
      siteName: t("name"),
      locale: locale === "ar" ? "ar_IQ" : "en_US",
    },
    twitter: { card: "summary_large_image", title, description },
    authors: [{ name: "Fatima Nasser", url: siteConfig.url }],
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0B0D0C" },
    { media: "(prefers-color-scheme: light)", color: "#E8E2D5" },
  ],
  colorScheme: "dark light",
};

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  // Only the namespaces used by Client Components are sent to the browser.
  const messages = await getMessages();
  const clientMessages = Object.fromEntries(clientNamespaces.map((ns) => [ns, messages[ns]]));

  return (
    <html lang={locale} dir={isRtl(locale) ? "rtl" : "ltr"} className={fontVariables} suppressHydrationWarning>
      <head>
        <BootScript />
      </head>
      <body>
        <RootState />
        <NextIntlClientProvider messages={clientMessages}>{children}</NextIntlClientProvider>
        <UmamiScript />
      </body>
    </html>
  );
}
