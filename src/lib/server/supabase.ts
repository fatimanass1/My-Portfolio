import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { env, hasDatabase } from "./env";

let client: SupabaseClient | null = null;

/**
 * Supabase client for the SERVER only.
 * It uses the service-role key, which bypasses Row Level Security —
 * that's why the browser never talks to the database directly:
 * every request goes through our API routes, which validate the input first.
 */
export function getSupabase(): SupabaseClient | null {
  if (!hasDatabase) return null;
  client ??= createClient(env.SUPABASE_URL!, env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}
