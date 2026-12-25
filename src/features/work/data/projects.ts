import type { StaticImageData } from "next/image";
import accountingAccounts from "../assets/accounting-accounts.webp";
import accountingHero from "../assets/accounting-hero.webp";
import accountingRules from "../assets/accounting-rules.webp";
import assessiqHero from "../assets/assessiq-hero.webp";
import assessiqList from "../assets/assessiq-list.webp";
import assessiqQuiz from "../assets/assessiq-quiz.webp";
import hrErpDark from "../assets/hr-erp-dark.webp";
import hrErpHero from "../assets/hr-erp-hero.webp";
import hrErpLight from "../assets/hr-erp-light.webp";
import ictjAdmin from "../assets/ictj-admin.webp";
import ictjExplore from "../assets/ictj-explore.webp";
import ictjHero from "../assets/ictj-hero.webp";
import innovateAdmin from "../assets/innovate-iraq-admin.webp";
import innovateHero from "../assets/innovate-iraq-hero.webp";
import innovateWizard from "../assets/innovate-iraq-wizard.webp";
import loomContact from "../assets/loom-contact.webp";
import loomHero from "../assets/loom-hero.webp";
import loomProfile from "../assets/loom-profile.webp";
import type { ProjectSlug } from "./slugs";

/**
 * Everything about a project that does NOT change with the language.
 * Texts (title, description, features…) live in ../i18n/<locale>.json under `projects.<slug>`.
 */
export type Project = {
  slug: ProjectSlug;
  year: string;
  /** null = internal system, no public link */
  live: string | null;
  /** label shown in the fake browser address bar */
  host: string;
  tags: string[];
  stack: string;
  cover: StaticImageData;
  gallery: [StaticImageData, StaticImageData] | null;
  theme: {
    /** card background token (--card1 … --card6) */
    card: string;
    /** accent used for numbers & labels */
    ink: string;
    /** solid color behind the screenshot while it loads */
    screen: string;
    /** case-study hero gradient + bubbles */
    grad: string;
    blob: string;
  };
};

export const projects: Project[] = [
  {
    slug: "innovate-iraq",
    year: "2026",
    live: "https://iraq-innovate.iaict.iq/",
    host: "iraq-innovate.iaict.iq",
    tags: ["Next.js", "TypeScript", "TanStack Query", "Zustand"],
    stack: "Next.js · TypeScript · Tailwind · TanStack Query · Zustand · React Hook Form + Zod",
    cover: innovateHero,
    gallery: [innovateWizard, innovateAdmin],
    theme: {
      card: "var(--card1)",
      ink: "color-mix(in srgb, #a8c55a var(--ink-bright), var(--text))",
      screen: "#1E1A2B",
      grad: "linear-gradient(135deg, #262E14, #6B8527 55%, #C4DE72)",
      blob: "#C4DE72",
    },
  },
  {
    slug: "ictj",
    year: "2026",
    live: "https://journal.iaict.iq/",
    host: "journal.iaict.iq",
    tags: ["Next.js", "TypeScript", "Radix UI", "TipTap"],
    stack: "Next.js · TypeScript · Tailwind · Radix UI · TipTap · Zustand · React Hook Form + Zod",
    cover: ictjHero,
    gallery: [ictjExplore, ictjAdmin],
    theme: {
      card: "var(--card2)",
      ink: "color-mix(in srgb, #5568c8 62%, var(--text))",
      screen: "#151C14",
      grad: "linear-gradient(135deg, #1B2152, #4A5DC0 55%, #AEB9F2)",
      blob: "#AEB9F2",
    },
  },
  {
    slug: "assessiq",
    year: "2026",
    live: "https://skills-system.iaict.iq/",
    host: "skills-system.iaict.iq",
    tags: ["React", "TanStack Start", "TanStack Query", "Zustand"],
    stack:
      "React · TypeScript · TanStack Start / Router / Query · Zustand · Tailwind · React Hook Form + Zod · i18next",
    cover: assessiqHero,
    gallery: [assessiqList, assessiqQuiz],
    theme: {
      card: "var(--card3)",
      ink: "color-mix(in srgb, #3660d8 62%, var(--text))",
      screen: "#24190F",
      grad: "linear-gradient(135deg, #13224F, #2F5FD0 55%, #9DB9F5)",
      blob: "#9DB9F5",
    },
  },
  {
    slug: "hr-erp",
    year: "2026",
    live: null,
    host: "hr-erp · internal",
    tags: ["React", "TanStack Router", "TanStack Query", "Zustand"],
    stack:
      "React · TypeScript · TanStack Router / Query · Zustand · Tailwind · React Hook Form + Zod · Recharts · i18next",
    cover: hrErpHero,
    gallery: [hrErpLight, hrErpDark],
    theme: {
      card: "var(--card4)",
      ink: "var(--pink)",
      screen: "#1E1630",
      grad: "linear-gradient(135deg, #2E1722, #A0476C 55%, #F4A6C0)",
      blob: "#F4A6C0",
    },
  },
  {
    slug: "accounting",
    year: "2026",
    live: null,
    host: "accounting · internal",
    tags: ["React", "TanStack Router", "TanStack Query", "Zustand"],
    stack:
      "React · TypeScript · TanStack Router / Query · Zustand · Tailwind · React Hook Form + Zod · i18next · Vitest · Playwright",
    cover: accountingHero,
    gallery: [accountingRules, accountingAccounts],
    theme: {
      card: "var(--card6)",
      ink: "color-mix(in srgb, #3ddbb4 var(--ink-bright), var(--text))",
      screen: "#0C1417",
      grad: "linear-gradient(135deg, #0A3B46, #0B5563 55%, #3DDBB4)",
      blob: "#3DDBB4",
    },
  },
  {
    slug: "loom",
    year: "2026",
    live: "https://loomme.io",
    host: "loomme.io",
    tags: ["Next.js", "TypeScript", "Tailwind", "Zustand"],
    stack: "Next.js (App Router) · React · TypeScript · Tailwind · Zustand · React Hook Form + Zod · react-pageflip",
    cover: loomHero,
    gallery: [loomProfile, loomContact],
    theme: {
      card: "var(--card5)",
      ink: "color-mix(in srgb, #d0de67 var(--ink-bright), var(--text))",
      screen: "#0E1008",
      grad: "linear-gradient(135deg, #2B3008, #A3B52A 55%, #E4EE8A)",
      blob: "#E4EE8A",
    },
  },
];

/** The project after this one (the last one leads back to the first). */
export const nextProject = (project: Project) => projects[(projects.indexOf(project) + 1) % projects.length];

export const getProject = (slug: string | null) => projects.find((p) => p.slug === slug) ?? null;
