/**
 * Typed wrapper around Umami's `window.umami.track`.
 * A silent no-op whenever the script isn't there (dev, ad-blocker, not loaded yet) — it must never break the UI.
 * Never put personal data (names, notes, emails) in the event data.
 */
export type ContactChannel = "email" | "whatsapp" | "linkedin" | "github" | "copy_email";

type EventName =
  | "cv_open"
  | "cv_download"
  | "case_open" // { project }
  | "secret_room_found"
  | "secret_hint_shown" // the "a secret is hiding in my name" card appeared
  | "secret_hint_click" // …and "Show me" was pressed
  | "star_lit"
  | "guestbook_post"
  | "language_switch" // { to }
  | "theme_switch" // { to }
  | "contact_click"; // { channel }

declare global {
  interface Window {
    umami?: { track: (name: string, data?: Record<string, string | number>) => unknown };
  }
}

export function track(name: EventName, data?: Record<string, string | number>) {
  try {
    window.umami?.track(name, data);
  } catch {
    /* never break the UI */
  }
}
