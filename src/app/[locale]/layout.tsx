import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { fontVariables } from "@/config/fonts";
import { isPreviewDeployment } from "@/config/deployment";
import { siteConfig } from "@/config/site";
import { UmamiScript } from "@/features/analytics";
import { clientNamespaces } from "@/i18n/messages";
import { isRtl, localeHome, routing } from "@/i18n/routing";
import { BootScript } from "@/shared/components/boot-script";
import { RootState } from "@/shared/components/root-state";
import "@/styles/globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const current = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;
  const t = await getTranslations({ locale: current, namespace: "common" });
  const title = t("meta.title");
  const description = t("meta.description");
  // The picture shown when the link is shared (WhatsApp, LinkedIn, X…).
  const ogImage = { url: `/og/${current}.jpg`, width: 1200, height: 630, alt: title };

  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    alternates: {
      canonical: localeHome(current),
      languages: { en: localeHome("en"), ar: localeHome("ar"), "x-default": localeHome("en") },
    },
    openGraph: {
      type: "website",
      url: localeHome(current),
      title,
      description,
      siteName: t("name"),
      locale: current === "ar" ? "ar_IQ" : "en_US",
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
    authors: [{ name: "Fatima Nasser", url: siteConfig.url }],
    robots: isPreviewDeployment ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  // The site opens dark whatever the system preference is; applyTheme / RootState keep this in step with the switch.
  themeColor: siteConfig.themeColors.dark,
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
