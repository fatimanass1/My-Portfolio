import { apiFetch } from "@/lib/api-client";

/**
 * How many explorers found the secret room. Reads the existing public `GET /api/explorers`
 * (CDN-cached), so no endpoint is added. Kept in shared so other features can show the number
 * without importing the secret-room feature.
 */
export const getExplorerTotal = () => apiFetch<{ total: number }>("/api/explorers").then((sky) => sky.total);
