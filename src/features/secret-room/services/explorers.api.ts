import { apiFetch } from "@/lib/api-client";
import type { Finder, LitStar, NewStar, Sky } from "../schemas/star.schema";

export const explorersApi = {
  sky: () => apiFetch<Sky>("/api/explorers"),
  found: (id: string) => apiFetch<Finder>("/api/explorers/found", { method: "POST", body: JSON.stringify({ id }) }),
  light: (body: NewStar) => apiFetch<LitStar>("/api/explorers", { method: "POST", body: JSON.stringify(body) }),
};
