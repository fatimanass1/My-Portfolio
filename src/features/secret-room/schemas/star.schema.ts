import * as z from "zod/mini";
import { cleanText, hasLink } from "@/lib/text";

export const STAR_NAME_MAX = 20;

/** What the visitor sends to light a star (validated in the browser AND on the server). */
export const newStarSchema = z.object({
  name: z.pipe(
    z.string().check(z.overwrite(cleanText)),
    z.string().check(
      z.minLength(1, "name_required"),
      z.maxLength(STAR_NAME_MAX, "name_too_long"),
      z.refine((n) => !hasLink(n), "no_links"),
    ),
  ),
});

export type NewStar = z.infer<typeof newStarSchema>;

/** A star in the sky (x / y are percentages of the screen). */
export type Star = { id: string; name: string; x: number; y: number };

export type Sky = { total: number; stars: Star[] };

export type LitStar = { star: Star; number: number };
