/** "24 Oct" in English, "٢٤ تشرين الأول" in Arabic (Iraqi month names). */
export function formatNoteDate(iso: string, locale: string) {
  try {
    return new Intl.DateTimeFormat(locale === "ar" ? "ar-IQ" : "en-GB", { day: "numeric", month: "short" }).format(
      new Date(iso),
    );
  } catch {
    return "";
  }
}
