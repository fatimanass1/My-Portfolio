import { apiFetch } from "@/lib/api-client";
import type { LitStar, NewStar, Sky } from "../schemas/star.schema";

export const explorersApi = {
  sky: () => apiFetch<Sky>("/api/explorers"),
  light: (body: NewStar) => apiFetch<LitStar>("/api/explorers", { method: "POST", body: JSON.stringify(body) }),
};
