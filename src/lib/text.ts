/** Normalises user text: removes control characters and squeezes whitespace. */
export const cleanText = (value: string) =>
  value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** True if the text looks like it contains a link (common spam pattern). */
export const hasLink = (value: string) => /(https?:\/\/|www\.|\.[a-z]{2,}\/)/i.test(value);
