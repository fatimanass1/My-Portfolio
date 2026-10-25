import { apiFetch } from "@/lib/api-client";
import type { NewNote, Note } from "../schemas/note.schema";

/** Browser → our API. (The browser never talks to the database directly.) */
export const guestbookApi = {
  list: () => apiFetch<Note[]>("/api/guestbook"),
  create: (note: NewNote) => apiFetch<Note>("/api/guestbook", { method: "POST", body: JSON.stringify(note) }),
};
