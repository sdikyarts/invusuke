import type { NextConfig } from "next";
import { IMAGE_WIDTHS } from "./lib/image-widths.mjs";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    imageSizes: IMAGE_WIDTHS.filter((w) => w < 640),
    deviceSizes: IMAGE_WIDTHS.filter((w) => w >= 640),
  },
  // Files in public/ are checked again on every visit by default. Pictures can stay for a day.
  headers: async () => [
    {
      source: "/_resized/:path*",
      headers: [
        { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" },
      ],
    },
  ],
  experimental: {
    // First paint no longer waits for a stylesheet request.
    inlineCss: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
