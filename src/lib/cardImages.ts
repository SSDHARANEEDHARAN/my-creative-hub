import { resolveProjectImageUrl } from "@/lib/projectPhotoUrl";

export const normalizeCardImages = (images: Array<string | null | undefined>): string[] =>
  Array.from(
    new Set(
      images
        .filter((src): src is string => typeof src === "string" && Boolean(src.trim()))
        .map((src) => resolveProjectImageUrl(src)),
    ),
  );

export const nextCardImageIndex = (currentIndex: number, imageCount: number): number => {
  if (imageCount <= 0) return 0;
  const safeCurrent = ((currentIndex % imageCount) + imageCount) % imageCount;
  return (safeCurrent + 1) % imageCount;
};

type BlogImageSource = {
  image: string;
  images?: string[] | null;
  content?: string;
};

/** Uses only the article's own cover, optional slideshow photos and inline photos. */
export const blogCardImages = (post: BlogImageSource): string[] => {
  const inlineImages = Array.from(
    post.content?.matchAll(/!\[[^\]]*\]\(([^\s)]+)(?:\s+["'][^"']*["'])?\)/g) ?? [],
    (match) => match[1],
  );
  return normalizeCardImages([post.image, ...(post.images ?? []), ...inlineImages]);
};
