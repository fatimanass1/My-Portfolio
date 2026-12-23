import { getTranslations } from "next-intl/server";

/** First Tab stop of the page: jumps over the header. Invisible until it receives keyboard focus. */
export async function SkipLink() {
  const t = await getTranslations("common");
  return (
    <a href="#main" className="btn btn-primary fixed start-6 top-6 z-[180] -translate-y-24 focus:translate-y-0">
      {t("skip")}
    </a>
  );
}
