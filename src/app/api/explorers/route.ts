import { connection } from "next/server";
import { explorersService } from "@/features/secret-room/server";
import { fail, noStore, ok, publicCache, readJson } from "@/lib/server/http";
import { visitorHash } from "@/lib/server/visitor";

/**
 * GET  /api/explorers → the stars in the secret-room sky + how many explorers so far
 * POST /api/explorers → light a new star  { name }
 */
export async function GET() {
  await connection();
  try {
    return ok(await explorersService.sky(), publicCache);
  } catch (error) {
    return fail(error);
  }
}

export async function POST(request: Request) {
  try {
    const lit = await explorersService.light(await readJson(request), visitorHash(request));
    return ok(lit, { status: 201, ...noStore });
  } catch (error) {
    return fail(error);
  }
}
