"use client";

/** Points next/image at the sizes made by scripts/images.mjs. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return `/_resized${src}.${width}.webp`;
}
