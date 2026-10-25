import "server-only";
import { createHash } from "node:crypto";
import { env } from "./env";

/**
 * Returns an anonymous fingerprint of the visitor's IP (salted SHA-256).
 * We never store raw IPs — only this hash, and only to limit spam.
 */
export function visitorHash(request: Request): string {
  const ip =
    request.headers.get("x-nf-client-connection-ip") ?? // Netlify
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";
  return createHash("sha256").update(`${env.IP_HASH_SALT}:${ip}`).digest("hex").slice(0, 32);
}
