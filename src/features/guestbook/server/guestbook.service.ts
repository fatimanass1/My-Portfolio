import "server-only";
import { ApiError } from "@/lib/server/http";
import { newNoteSchema, type Note } from "../schemas/note.schema";
import { guestbookRepository } from "./guestbook.repository";

/**
 * BUSINESS LOGIC — the rules of the guestbook, independent of HTTP or the database.
 */
const WALL_SIZE = 12;
const MAX_NOTES_PER_WINDOW = 3;
const WINDOW_MINUTES = 10;

export const guestbookService = {
  /** The notes shown on the wall (newest first). */
  list(): Promise<Note[]> {
    return guestbookRepository.latest(WALL_SIZE);
  },

  /** Validates, rate-limits and saves a new note. */
  async create(input: unknown, ipHash: string): Promise<Note> {
    const parsed = newNoteSchema.parse(input); // throws ZodError → 400

    if (parsed.website) throw new ApiError(400, "bot", "Rejected");

    const since = new Date(Date.now() - WINDOW_MINUTES * 60_000).toISOString();
    const recent = await guestbookRepository.countRecentByVisitor(ipHash, since);
    if (recent >= MAX_NOTES_PER_WINDOW) {
      throw new ApiError(429, "rate_limited", "Too many notes — try again in a few minutes");
    }

    return guestbookRepository.insert({
      name: parsed.name,
      message: parsed.message,
      color: parsed.color,
      doodle: parsed.doodle,
      rotation: Math.round((Math.random() * 12 - 6) * 10) / 10, // a little random tilt
      ipHash,
    });
  },
};
