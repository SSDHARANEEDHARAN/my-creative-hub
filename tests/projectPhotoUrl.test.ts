import { describe, expect, it } from "bun:test";
import { resolveProjectImageUrl, resolveProjectPhotoUrl } from "../src/lib/projectPhotoUrl";

describe("resolveProjectPhotoUrl", () => {
  it("points Lovable-only media paths at the public host so other hosts like Vercel can load them", () => {
    expect(resolveProjectPhotoUrl("/__l5e/assets-v1/abc/video.mp4")).toBe(
      "https://story-and-more.lovable.app/__l5e/assets-v1/abc/video.mp4",
    );
  });
  it("leaves site files and external links unchanged", () => {
    expect(resolveProjectPhotoUrl("/models/new-page-robot.splinecode")).toBe("/models/new-page-robot.splinecode");
    expect(resolveProjectPhotoUrl("https://drive.google.com/x")).toBe("https://drive.google.com/x");
  });
});

describe("resolveProjectImageUrl", () => {
  it("turns a Drive share page into a direct image preview", () => {
    expect(resolveProjectImageUrl("https://drive.google.com/file/d/1Be-QGiUKJMihWdo8-27J94-e1fjeGzrE/view?usp=sharing")).toBe(
      "https://drive.google.com/thumbnail?id=1Be-QGiUKJMihWdo8-27J94-e1fjeGzrE&sz=w1600",
    );
  });

  it("keeps normal image files, external photos and existing Drive thumbnails unchanged", () => {
    expect(resolveProjectImageUrl("/images/photo.jpg")).toBe("/images/photo.jpg");
    expect(resolveProjectImageUrl("https://images.unsplash.com/photo-123")).toBe("https://images.unsplash.com/photo-123");
    const thumbnail = "https://drive.google.com/thumbnail?id=1Be-QGiUKJMihWdo8-27J94-e1fjeGzrE&sz=w1600";
    expect(resolveProjectImageUrl(thumbnail)).toBe(thumbnail);
  });
});
