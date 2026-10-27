"use client";

import { useCallback, useEffect, useState, type RefObject } from "react";
import { ApiClientError } from "@/lib/api-client";
import { track } from "@/lib/analytics/track";
import { useNearViewport } from "@/shared/hooks/use-near-viewport";
import { play } from "@/shared/sound/use-sound";
import type { Note } from "../schemas/note.schema";
import { guestbookApi } from "../services/guestbook.api";

export type FormStatus = { kind: "idle" } | { kind: "sending" } | { kind: "success" } | { kind: "error"; code: string };

type Draft = { name: string; message: string; color: number; doodle: number; website: string };

const emptyDraft: Draft = { name: "", message: "", color: 0, doodle: 0, website: "" };

/**
 * All guestbook state & logic for the UI:
 * loads the wall when the section comes near the screen, and pins new notes.
 */
export function useGuestbook(sectionRef: RefObject<HTMLElement | null>) {
  const near = useNearViewport(sectionRef);
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [newId, setNewId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [status, setStatus] = useState<FormStatus>({ kind: "idle" });

  useEffect(() => {
    if (!near) return;
    let cancelled = false;
    guestbookApi
      .list()
      .then((list) => !cancelled && setNotes(list))
      .catch(() => {
        /* wall stays with Fatima's note only */
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [near]);

  const update = useCallback(<K extends keyof Draft>(key: K, value: Draft[K]) => {
    setDraft((d) => ({ ...d, [key]: value }));
    setStatus((s) => (s.kind === "error" || s.kind === "success" ? { kind: "idle" } : s));
  }, []);

  const submit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      // zod is only needed once the visitor submits — keep it out of the first-load JavaScript.
      const { newNoteSchema } = await import("../schemas/note.schema");
      const parsed = newNoteSchema.safeParse(draft);
      if (!parsed.success) {
        play("err");
        setStatus({ kind: "error", code: parsed.error.issues[0]?.message ?? "invalid" });
        return;
      }

      setStatus({ kind: "sending" });
      try {
        const note = await guestbookApi.create(parsed.data);
        setNotes((list) => [note, ...list].slice(0, 12));
        setNewId(note.id);
        setDraft((d) => ({ ...emptyDraft, color: d.color, doodle: d.doodle }));
        setStatus({ kind: "success" });
        play("post");
        track("guestbook_post");
      } catch (err) {
        play("err");
        setStatus({ kind: "error", code: err instanceof ApiClientError ? err.code : "server_error" });
      }
    },
    [draft],
  );

  return { notes, loading, newId, draft, update, submit, status };
}
