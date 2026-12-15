import { describe, expect, it } from "bun:test";
import { blogCardImages, nextCardImageIndex, normalizeCardImages } from "../src/lib/cardImages";

describe("card image rotation", () => {
  it("advances one photo at a time and wraps to the first", () => {
    expect(nextCardImageIndex(0, 3)).toBe(1);
    expect(nextCardImageIndex(1, 3)).toBe(2);
    expect(nextCardImageIndex(2, 3)).toBe(0);
    expect(nextCardImageIndex(0, 0)).toBe(0);
  });

  it("removes empty and duplicate photos without changing their order", () => {
    expect(normalizeCardImages(["/one.jpg", "", "/two.jpg", "/one.jpg"])).toEqual(["/one.jpg", "/two.jpg"]);
  });

  it("uses only the blog post's own cover, slideshow and inline photos", () => {
    expect(blogCardImages({
      image: "/cover.jpg",
      images: ["/second.jpg"],
      content: "![Detail](/detail.jpg)",
    })).toEqual(["/cover.jpg", "/second.jpg", "/detail.jpg"]);
  });
});
