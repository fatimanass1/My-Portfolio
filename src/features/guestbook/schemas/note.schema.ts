import * as z from "zod/mini";
import { cleanText, hasLink } from "@/lib/text";

export const NOTE_LIMITS = { name: 24, message: 90, colors: 5, doodles: 4 } as const;

/** Trims & normalises the text first, then checks it. Error messages are short codes the UI translates. */
const text = (max: number, required: string, tooLong: string) =>
  z.pipe(
    z.string().check(z.overwrite(cleanText)),
    z.string().check(
      z.minLength(1, required),
      z.maxLength(max, tooLong),
      z.refine((v) => !hasLink(v), "no_links"),
    ),
  );

/**
 * What the visitor sends when pinning a note.
 * The SAME schema validates the form in the browser and the request on the server.
 * (zod/mini = the lightweight build of Zod → tiny impact on the page's JavaScript.)
 */
export const newNoteSchema = z.object({
  name: text(NOTE_LIMITS.name, "name_required", "name_too_long"),
  message: text(NOTE_LIMITS.message, "message_required", "message_too_long"),
  color: z.number().check(z.int(), z.minimum(0), z.maximum(NOTE_LIMITS.colors - 1)),
  doodle: z.number().check(z.int(), z.minimum(0), z.maximum(NOTE_LIMITS.doodles - 1)),
  /** honeypot: a hidden field real people never fill */
  website: z.optional(z.string().check(z.maxLength(0, "bot"))),
});

export type NewNote = z.infer<typeof newNoteSchema>;

/** A note as returned by the API. */
export type Note = {
  id: string;
  name: string;
  message: string;
  color: number;
  doodle: number;
  rotation: number;
  createdAt: string;
};
