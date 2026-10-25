import "server-only";
import { z } from "zod";

/**
 * Server-side environment variables, validated once.
 * These are SECRET — they never reach the browser.
 *
 * If the Supabase variables are missing (e.g. on your laptop before setup),
 * the API falls back to a temporary in-memory store so the site still works.
 */
const schema = z.object({
  SUPABASE_URL: z.url().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(20).optional(),
  /** random string used to anonymise visitor IPs before storing them */
  IP_HASH_SALT: z.string().min(8).default("dev-only-salt-change-me"),
});

const parsed = schema.safeParse(process.env);

if (!parsed.success) {
  console.error("❌ Invalid environment variables:", z.prettifyError(parsed.error));
  throw new Error("Invalid environment variables — check your .env file");
}

export const env = parsed.data;

export const hasDatabase = Boolean(env.SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY);
