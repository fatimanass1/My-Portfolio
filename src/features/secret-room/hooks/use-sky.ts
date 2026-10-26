"use client";

import { useCallback, useEffect, useState } from "react";
import { ApiClientError } from "@/lib/api-client";
import { track } from "@/lib/analytics/track";
import { play } from "@/shared/sound/use-sound";
import { newStarSchema, type Star } from "../schemas/star.schema";
import { explorersApi } from "../services/explorers.api";

const MINE_KEY = "fn-star-v2";

type Mine = { id: string; number: number; name: string; x: number; y: number };

const readMine = (): Mine | null => {
  try {
    const raw = localStorage.getItem(MINE_KEY);
    return raw ? (JSON.parse(raw) as Mine) : null;
  } catch {
    return null;
  }
};

export type LightStatus = "idle" | "sending" | "error" | "rate_limited";

/** Loads the shared sky of explorer stars and lets the visitor light their own. */
export function useSky() {
  const [stars, setStars] = useState<Star[]>([]);
  const [total, setTotal] = useState(0);
  const [mine, setMine] = useState<Mine | null>(readMine); // this component only runs in the browser
  const [justLit, setJustLit] = useState(false);
  const [name, setName] = useState("");
  const [status, setStatus] = useState<LightStatus>("idle");

  useEffect(() => {
    explorersApi
      .sky()
      .then((sky) => {
        setStars(sky.stars);
        setTotal(sky.total);
      })
      .catch(() => {});
  }, []);

  const light = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const parsed = newStarSchema.safeParse({ name });
      if (!parsed.success) {
        play("err");
        return;
      }
      setStatus("sending");
      try {
        const { star, number } = await explorersApi.light(parsed.data);
        const me: Mine = { ...star, number };
        try {
          localStorage.setItem(MINE_KEY, JSON.stringify(me));
        } catch {
          /* ignore */
        }
        setMine(me);
        setJustLit(true);
        setStars((list) => [...list.filter((s) => s.id !== star.id), star]);
        setTotal((t) => Math.max(t, number));
        setStatus("idle");
        play("post");
        track("star_lit");
      } catch (err) {
        play("err");
        setStatus(err instanceof ApiClientError && err.code === "rate_limited" ? "rate_limited" : "error");
      }
    },
    [name],
  );

  // Make sure the visitor's own star is in the sky even if it's older than the latest 60.
  const sky = mine && !stars.some((s) => s.id === mine.id) ? [...stars, mine] : stars;
  const explorerNumber = mine ? mine.number : total + 1;

  return { sky, mine, justLit, explorerNumber, name, setName, light, status };
}
