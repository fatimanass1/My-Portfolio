import type { StaticImageData } from "next/image";
import assessiqHero from "../assets/assessiq-hero.webp";
import assessiqList from "../assets/assessiq-list.webp";
import assessiqQuiz from "../assets/assessiq-quiz.webp";
import hrErpDark from "../assets/hr-erp-dark.webp";
import hrErpHero from "../assets/hr-erp-hero.webp";
import hrErpLight from "../assets/hr-erp-light.webp";
import ictjHero from "../assets/ictj-hero.webp";
import innovateAdmin from "../assets/innovate-iraq-admin.webp";
import innovateHero from "../assets/innovate-iraq-hero.webp";
import innovateWizard from "../assets/innovate-iraq-wizard.webp";
import loomContact from "../assets/loom-contact.webp";
import loomHero from "../assets/loom-hero.webp";
import loomProfile from "../assets/loom-profile.webp";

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
    /** card background token (--card1 … --card5) */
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

export const projectSlugs = ["innovate-iraq", "ictj", "assessiq", "hr-erp", "loom"] as const;
export type ProjectSlug = (typeof projectSlugs)[number];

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
      ink: "color-mix(in srgb, #a8c55a 62%, var(--text))",
      screen: "#1E1A2B",
      grad: "linear-gradient(135deg, #2E2547, #6E57B8 55%, #C9B3F5)",
      blob: "#C9B3F5",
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
    gallery: null,
    theme: {
      card: "var(--card2)",
      ink: "color-mix(in srgb, #5568c8 62%, var(--text))",
      screen: "#151C14",
      grad: "linear-gradient(135deg, #1A2615, #4E7A2A 55%, #BEE27C)",
      blob: "#BEE27C",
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
      grad: "linear-gradient(135deg, #2E1D12, #A85E3A 55%, #F7B99A)",
      blob: "#F7B99A",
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
      ink: "color-mix(in srgb, #d0de67 62%, var(--text))",
      screen: "#0E1008",
      grad: "linear-gradient(135deg, #12202A, #3C7EA0 55%, #8FD3F4)",
      blob: "#8FD3F4",
    },
  },
];

export const getProject = (slug: string | null) => projects.find((p) => p.slug === slug) ?? null;
