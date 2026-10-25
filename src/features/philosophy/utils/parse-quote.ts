export type QuoteWord = {
  text: string;
  /** index of the highlighted word (0, 1, 2) or null */
  highlight: number | null;
  /** scroll range in which this word "lights up" */
  range: string;
  /** scroll range of the highlighter stroke under a highlighted word */
  markRange: string;
};

/**
 * Splits the quote into words. Words wrapped in *asterisks* are highlighted.
 * Each word lights up a little later than the previous one as you scroll.
 * Ranges use `contain` = the part of the scroll where the section is pinned,
 * so the whole sequence always plays while it's on screen (any screen size).
 */
export function parseQuote(quote: string): QuoteWord[] {
  const parts = quote.split(" ");
  let hlCount = 0;
  return parts.map((w, i) => {
    const isHl = w.includes("*");
    const start = (i / parts.length) * 60;
    return {
      text: w.replace(/\*/g, ""),
      highlight: isHl ? Math.min(hlCount++, 2) : null,
      range: `contain ${start.toFixed(1)}% contain ${(start + 6).toFixed(1)}%`,
      markRange: `contain ${(start + 5).toFixed(1)}% contain ${(start + 11).toFixed(1)}%`,
    };
  });
}
