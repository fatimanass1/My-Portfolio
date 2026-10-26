import { explorersService } from "@/features/secret-room/server";
import { fail, noStore, ok, readJson } from "@/lib/server/http";
import { visitorHash } from "@/lib/server/visitor";

/**
 * POST /api/explorers/found → a visitor found the secret room  { id }
 * Registers them anonymously (once per browser) and returns their place among all finders.
 */
export async function POST(request: Request) {
  try {
    const finder = await explorersService.found(await readJson(request), visitorHash(request));
    return ok(finder, noStore);
  } catch (error) {
    return fail(error);
  }
}
