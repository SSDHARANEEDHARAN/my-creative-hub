import { describe, expect, it } from "bun:test";
import { FOOTER_QUOTES, nextQuoteIndex } from "../src/lib/footerQuotes";

describe("footer quote refresh selection", () => {
  it("selects a quote from the engineering and technology collection", () => {
    const index = nextQuoteIndex(null, () => 0);
    expect(index).toBe(0);
    expect(FOOTER_QUOTES[index]).toContain("Engineering");
  });

  it("never immediately repeats the previous quote", () => {
    for (let previous = 0; previous < FOOTER_QUOTES.length; previous += 1) {
      expect(nextQuoteIndex(previous, () => 0)).not.toBe(previous);
      expect(nextQuoteIndex(previous, () => 0.999999)).not.toBe(previous);
    }
  });
});
