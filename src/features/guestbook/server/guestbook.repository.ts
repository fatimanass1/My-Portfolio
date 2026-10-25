import "server-only";
import { getSupabase } from "@/lib/server/supabase";
import type { Note } from "../schemas/note.schema";

/**
 * DATA LAYER — the only file that knows HOW notes are stored.
 * Swap Supabase for another database later by changing just this file.
 */
type Row = {
  id: number;
  name: string;
  message: string;
  color: number;
  doodle: number;
  rotation: number;
  created_at: string;
};

export type InsertNote = Omit<Note, "id" | "createdAt"> & { ipHash: string };

const TABLE = "guestbook_notes";
const toNote = (r: Row): Note => ({
  id: String(r.id),
  name: r.name,
  message: r.message,
  color: r.color,
  doodle: r.doodle,
  rotation: r.rotation,
  createdAt: r.created_at,
});

/* In-memory fallback for local development without Supabase (resets on restart). */
const memory: (Note & { ipHash: string })[] = [];

export const guestbookRepository = {
  async latest(limit: number): Promise<Note[]> {
    const db = getSupabase();
    if (!db) return memory.slice(-limit).reverse();

    const { data, error } = await db
      .from(TABLE)
      .select("id, name, message, color, doodle, rotation, created_at")
      .eq("is_visible", true)
      .order("created_at", { ascending: false })
      .limit(limit);
    if (error) throw error;
    return (data as Row[]).map(toNote);
  },

  async countRecentByVisitor(ipHash: string, sinceIso: string): Promise<number> {
    const db = getSupabase();
    if (!db) return memory.filter((n) => n.ipHash === ipHash && n.createdAt >= sinceIso).length;

    const { count, error } = await db
      .from(TABLE)
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .gte("created_at", sinceIso);
    if (error) throw error;
    return count ?? 0;
  },

  async insert(note: InsertNote): Promise<Note> {
    const db = getSupabase();
    if (!db) {
      const saved = { ...note, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
      memory.push(saved);
      const { id, name, message, color, doodle, rotation, createdAt } = saved;
      return { id, name, message, color, doodle, rotation, createdAt };
    }

    const { data, error } = await db
      .from(TABLE)
      .insert({
        name: note.name,
        message: note.message,
        color: note.color,
        doodle: note.doodle,
        rotation: note.rotation,
        ip_hash: note.ipHash,
      })
      .select("id, name, message, color, doodle, rotation, created_at")
      .single();
    if (error) throw error;
    return toNote(data as Row);
  },
};
