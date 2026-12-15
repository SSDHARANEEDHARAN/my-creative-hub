// Use the public asset host rather than relying on the current preview's origin.
// These URLs contain no Google Photos session, local file path or expiring token.
const PROJECT_PHOTO_ORIGIN = "https://story-and-more.lovable.app";

export const resolveProjectPhotoUrl = (src: string): string => {
  if (src.startsWith("/__l5e/assets-v1/")) {
    return `${PROJECT_PHOTO_ORIGIN}${src}`;
  }
  return src;
};

/** Google Drive share pages are not image files; thumbnail serves the actual photo. */
export const resolveProjectImageUrl = (source: string): string => {
  const src = resolveProjectPhotoUrl(source.trim());
  if (/^https:\/\/drive\.google\.com\/thumbnail[?]/.test(src)) return src;
  const id = src.match(/\/d\/([A-Za-z0-9_-]{10,})/)?.[1]
    ?? src.match(/[?&]id=([A-Za-z0-9_-]{10,})/)?.[1];
  if (!id || !/(^https:\/\/(?:drive|docs)\.google\.com\/|^https:\/\/lh3\.googleusercontent\.com\/)/.test(src)) return src;
  return `https://drive.google.com/thumbnail?id=${id}&sz=w1600`;
};