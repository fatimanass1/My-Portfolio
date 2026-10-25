import { connection } from "next/server";
import { guestbookService } from "@/features/guestbook/server";
import { fail, noStore, ok, publicCache, readJson } from "@/lib/server/http";
import { visitorHash } from "@/lib/server/visitor";

/**
 * GET  /api/guestbook → latest notes on the wall
 * POST /api/guestbook → pin a new note  { name, message, color, doodle }
 *
 * Route handlers stay thin: they only translate HTTP ⇄ the feature's service.
 */
export async function GET() {
  await connection(); // always read fresh data at request time (CDN still caches 30s)
  try {
    return ok(await guestbookService.list(), publicCache);
  } catch (error) {
    return fail(error);
  }
}

export async function POST(request: Request) {
  try {
    const note = await guestbookService.create(await readJson(request), visitorHash(request));
    return ok(note, { status: 201, ...noStore });
  } catch (error) {
    return fail(error);
  }
}
