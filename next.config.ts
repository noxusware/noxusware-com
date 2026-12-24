import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // English and the other languages have separate root layouts, so the 404 page needs its own.
  // The build cache is off because the server keeps it between updates and once replayed an old failure.
  experimental: { globalNotFound: true, turbopackFileSystemCacheForBuild: false },
  productionBrowserSourceMaps: false,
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
