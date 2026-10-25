import "server-only";
import { getSupabase } from "@/lib/server/supabase";
import type { Star } from "../schemas/star.schema";

/** DATA LAYER for the secret-room stars ("explorers"). */
type Row = { id: number; name: string; x: number; y: number; created_at: string };

const TABLE = "explorers";
const toStar = (r: Row): Star => ({ id: String(r.id), name: r.name, x: r.x, y: r.y });

/* In-memory fallback for local development without Supabase. */
const memory: (Star & { ipHash: string; createdAt: string })[] = [];

export const explorersRepository = {
  async latest(limit: number): Promise<Star[]> {
    const db = getSupabase();
    if (!db) return memory.slice(-limit).map(({ id, name, x, y }) => ({ id, name, x, y }));

    const { data, error } = await db
      .from(TABLE)
      .select("id, name, x, y, created_at")
      .eq("is_visible", true)
      .order("created_at", { ascending: false })
      .limit(limit);
    if (error) throw error;
    return (data as Row[]).map(toStar).reverse();
  },

  async count(): Promise<number> {
    const db = getSupabase();
    if (!db) return memory.length;

    const { count, error } = await db.from(TABLE).select("id", { count: "exact", head: true });
    if (error) throw error;
    return count ?? 0;
  },

  async countRecentByVisitor(ipHash: string, sinceIso: string): Promise<number> {
    const db = getSupabase();
    if (!db) return memory.filter((s) => s.ipHash === ipHash && s.createdAt >= sinceIso).length;

    const { count, error } = await db
      .from(TABLE)
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .gte("created_at", sinceIso);
    if (error) throw error;
    return count ?? 0;
  },

  async insert(star: Omit<Star, "id"> & { ipHash: string }): Promise<Star> {
    const db = getSupabase();
    if (!db) {
      const saved = { ...star, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
      memory.push(saved);
      return { id: saved.id, name: saved.name, x: saved.x, y: saved.y };
    }

    const { data, error } = await db
      .from(TABLE)
      .insert({ name: star.name, x: star.x, y: star.y, ip_hash: star.ipHash })
      .select("id, name, x, y, created_at")
      .single();
    if (error) throw error;
    return toStar(data as Row);
  },
};
