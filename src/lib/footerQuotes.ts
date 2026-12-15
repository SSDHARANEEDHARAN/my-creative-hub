export const FOOTER_QUOTES = [
  "Engineering turns curiosity into systems that move, sense, and solve.",
  "Technology becomes meaningful when precision meets purpose.",
  "Every mechanism begins as an idea; engineering gives it motion.",
  "Build with curiosity. Test with rigor. Improve without limits.",
  "Robotics brings mechanical design, electronics, and code together.",
  "Innovation starts when a difficult problem becomes an invitation to create.",
  "Good engineering makes complex technology feel effortless.",
  "From circuits to systems, every detail shapes what technology can become.",
] as const;

const QUOTE_STORAGE_KEY = "footer-engineering-quote-index";

/** Choose a valid quote and avoid repeating the previous one on a refresh. */
export function nextQuoteIndex(
  previousIndex: number | null,
  random: () => number = Math.random,
): number {
  const count = FOOTER_QUOTES.length;
  if (
    previousIndex === null ||
    !Number.isInteger(previousIndex) ||
    previousIndex < 0 ||
    previousIndex >= count
  ) {
    return Math.floor(random() * count);
  }

  return (previousIndex + 1 + Math.floor(random() * (count - 1))) % count;
}

export function selectFooterQuote(): string {
  let previousIndex: number | null = null;

  try {
    const stored = window.sessionStorage.getItem(QUOTE_STORAGE_KEY);
    previousIndex = stored === null ? null : Number(stored);
  } catch {
    // Storage can be unavailable in privacy-restricted browsers; random selection still works.
  }

  const index = nextQuoteIndex(previousIndex);

  try {
    window.sessionStorage.setItem(QUOTE_STORAGE_KEY, String(index));
  } catch {
    // The quote does not need storage to render.
  }

  return FOOTER_QUOTES[index];
}
