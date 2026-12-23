/**
 * Normalises user text: removes control characters, invisible characters and direction overrides (one of those can
 * flip the text of everything after it), then squeezes whitespace.
 * The two joiners (U+200C / U+200D) stay inside a text — Kurdish and emoji need them — but not at its edges, so a
 * name can't be made of nothing but invisible characters.
 */
export const cleanText = (value: string) =>
  value
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, " ")
    .replace(/[\u00AD\u061C\u180E\u200B\u200E\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, "")
    .replace(/\s+/g, " ")
    .replace(/^[\s\u200C\u200D]+|[\s\u200C\u200D]+$/g, "");

/** Endings that make "name.ending" a web address. Not every one that exists: "Next.js" or "nice.so" must stay allowed. */
const DOMAIN = /[a-z0-9-]\.(com|net|org|info|biz|io|co|dev|app|ai|xyz|shop|store|online|site|club|vip|ru|cn|iq|uk)\b/i;

/** True if the text looks like it contains a link (common spam pattern), with or without "https://". */
export const hasLink = (value: string) => /(https?:|www\.|\.[a-z]{2,}\/|\bt\.me\b)/i.test(value) || DOMAIN.test(value);
