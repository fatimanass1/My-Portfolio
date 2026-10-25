import "server-only";
import { $ZodError } from "zod/v4/core";

/**
 * Small helpers so every API route answers in the same shape:
 *   success → { data: … }
 *   failure → { error: { code, message } }
 */
export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}

export const ok = <T>(data: T, init?: ResponseInit) => Response.json({ data }, init);

export function fail(error: unknown) {
  if (error instanceof ApiError) {
    return Response.json({ error: { code: error.code, message: error.message } }, { status: error.status });
  }
  if (error instanceof $ZodError) {
    // Our schemas use short error codes as messages (e.g. "name_required"), so the UI can translate them.
    const code = error.issues[0]?.message ?? "invalid_input";
    return Response.json({ error: { code, message: code } }, { status: 400 });
  }
  console.error("[api] unexpected error:", error);
  return Response.json({ error: { code: "server_error", message: "Something went wrong" } }, { status: 500 });
}

/** Reads the JSON body safely (bad JSON → 400 instead of a crash). */
export async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw new ApiError(400, "invalid_json", "Body must be valid JSON");
  }
}

/** Short CDN cache for public GET endpoints (fast for everyone, fresh enough). */
export const publicCache = { headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=300" } };
export const noStore = { headers: { "Cache-Control": "no-store" } };
