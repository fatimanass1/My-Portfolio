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

/** What a browser sends when it finds the room: a random id it made up (kept in its localStorage). */
export const finderSchema = z.object({ id: z.uuid() });

/** The visitor's place among everyone who found the room, and how many have found it so far. */
export type Finder = { number: number; total: number };

/** A star in the sky (x / y are percentages of the screen). */
export type Star = { id: string; name: string; x: number; y: number };

/** `total` = how many visitors found the room (a star is optional). */
export type Sky = { total: number; stars: Star[] };

export type LitStar = { star: Star; number: number };
