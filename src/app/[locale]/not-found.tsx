import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("common");
  return { title: `${t("notFound.title")} — ${t("name")}`, robots: { index: false } };
}

export default async function NotFound() {
  const t = await getTranslations("common.notFound");
  return (
    <main className="relative grid min-h-svh place-items-center overflow-hidden px-6 text-center">
      <div aria-hidden className="gridbg" />
      <div className="relative flex flex-col items-center gap-6">
        <span className="mono text-[13px] text-accent-ink">✦ 404</span>
        <h1 className="disp sec-h">{t("title")}</h1>
        <p className="m-0 max-w-[420px] text-muted">{t("text")}</p>
        <Link href="/" className="btn btn-primary">
          {t("home")}
        </Link>
      </div>
    </main>
  );
}
