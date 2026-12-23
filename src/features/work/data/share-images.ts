import type { StaticImageData } from "next/image";
import type { Locale } from "@/i18n/routing";
import accountingAr from "../assets/share/accounting-ar.jpg";
import accountingEn from "../assets/share/accounting-en.jpg";
import assessiqAr from "../assets/share/assessiq-ar.jpg";
import assessiqEn from "../assets/share/assessiq-en.jpg";
import hrErpAr from "../assets/share/hr-erp-ar.jpg";
import hrErpEn from "../assets/share/hr-erp-en.jpg";
import ictjAr from "../assets/share/ictj-ar.jpg";
import ictjEn from "../assets/share/ictj-en.jpg";
import innovateIraqAr from "../assets/share/innovate-iraq-ar.jpg";
import innovateIraqEn from "../assets/share/innovate-iraq-en.jpg";
import loomAr from "../assets/share/loom-ar.jpg";
import loomEn from "../assets/share/loom-en.jpg";
import type { ProjectSlug } from "./slugs";

/** 1200×630 picture shown when a project's link is shared. Used by page metadata only, never by the browser bundle. */
export const shareImages: Record<ProjectSlug, Record<Locale, StaticImageData>> = {
  "innovate-iraq": { en: innovateIraqEn, ar: innovateIraqAr },
  ictj: { en: ictjEn, ar: ictjAr },
  assessiq: { en: assessiqEn, ar: assessiqAr },
  "hr-erp": { en: hrErpEn, ar: hrErpAr },
  accounting: { en: accountingEn, ar: accountingAr },
  loom: { en: loomEn, ar: loomAr },
};
