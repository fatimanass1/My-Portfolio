import "server-only";
import { getSupabase } from "@/lib/server/supabase";
import type { Star } from "../schemas/star.schema";

/** DATA LAYER for the secret-room stars ("explorers"). */
type Row = { id: number; name: string; x: number; y: number; created_at: string };

const TABLE = "explorers";
const FINDERS = "room_finders";
const toStar = (r: Row): Star => ({ id: String(r.id), name: r.name, x: r.x, y: r.y });

/* In-memory fallback for local development without Supabase. */
const memory: (Star & { ipHash: string; createdAt: string })[] = [];
const memoryFinders: { finderId: string; ipHash: string; createdAt: string }[] = [];

/** A finder's place = how many finders registered up to and including this row. */
async function rank(db: NonNullable<ReturnType<typeof getSupabase>>, id: number): Promise<number> {
  const { count, error } = await db.from(FINDERS).select("id", { count: "exact", head: true }).lte("id", id);
  if (error) throw error;
  return count ?? 1;
}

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

  /* ── Finders: everyone who found the room (a star is optional) ── */

  /** Number of finders. */
  async countFinders(): Promise<number> {
    const db = getSupabase();
    if (!db) return memoryFinders.length;

    const { count, error } = await db.from(FINDERS).select("id", { count: "exact", head: true });
    if (error) throw error;
    return count ?? 0;
  },

  /** This finder's place (1 = the first one to find the room), or null if it hasn't been registered yet. */
  async finderNumber(finderId: string): Promise<number | null> {
    const db = getSupabase();
    if (!db) {
      const index = memoryFinders.findIndex((f) => f.finderId === finderId);
      return index === -1 ? null : index + 1;
    }

    const { data, error } = await db.from(FINDERS).select("id").eq("finder_id", finderId).maybeSingle();
    if (error) throw error;
    return data ? rank(db, (data as { id: number }).id) : null;
  },

  async countRecentFindersByVisitor(ipHash: string, sinceIso: string): Promise<number> {
    const db = getSupabase();
    if (!db) return memoryFinders.filter((f) => f.ipHash === ipHash && f.createdAt >= sinceIso).length;

    const { count, error } = await db
      .from(FINDERS)
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .gte("created_at", sinceIso);
    if (error) throw error;
    return count ?? 0;
  },

  /** Registers a finder and returns its place. Safe to call twice with the same id. */
  async insertFinder(finderId: string, ipHash: string): Promise<number> {
    const db = getSupabase();
    if (!db) {
      memoryFinders.push({ finderId, ipHash, createdAt: new Date().toISOString() });
      return memoryFinders.length;
    }

    const { data, error } = await db
      .from(FINDERS)
      .insert({ finder_id: finderId, ip_hash: ipHash })
      .select("id")
      .single();
    if (error) {
      if (error.code === "23505") return (await this.finderNumber(finderId)) ?? this.countFinders(); // a parallel request won
      throw error;
    }
    return rank(db, (data as { id: number }).id);
  },
};
