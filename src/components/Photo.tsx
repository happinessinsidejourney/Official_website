"use client";

import Image, { type ImageLoaderProps, type ImageProps } from "next/image";

/** `sizes` for a photo across the whole screen. Phones are tall, so there the photo is wider than the screen. */
export const FULL_WIDTH = "(max-width: 768px) 150vw, 100vw";

// Asks Sanity for the size this screen needs: small on phones, full HD and more on sharp laptop
// screens, but never larger than the original. `w` and `h` in the address give the shape.
function sanityLoader({ src, width }: ImageLoaderProps) {
  const url = new URL(src);
  const { searchParams: q, pathname } = url;
  const [, , cropWidth, cropHeight] = q.get("rect")?.split(",").map(Number) ?? [];
  const original = pathname.match(/-(\d+)x(\d+)\.\w+$/);
  const maxWidth = cropWidth ?? Number(original?.[1] ?? width);
  const maxHeight = cropHeight ?? Number(original?.[2] ?? Infinity);
  const shape = q.has("h") ? Number(q.get("w")) / Number(q.get("h")) : null;

  const w = Math.round(Math.min(width, maxWidth, shape ? maxHeight * shape : Infinity));
  q.set("w", String(w));
  if (shape) q.set("h", String(Math.round(w / shape)));
  q.set("q", "82");
  return url.href;
}

/** next/image, but photos from Sanity come straight from Sanity instead of through our own server. */
export function Photo({ alt, ...props }: ImageProps & { src: string }) {
  return <Image {...props} alt={alt} loader={props.src.startsWith("https://cdn.sanity.io/") ? sanityLoader : undefined} />;
}
