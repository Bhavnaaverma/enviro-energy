import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export", // plain files in /out for the existing Apache server
  trailingSlash: true,
  images: { unoptimized: true }, // images are optimised by scripts/images.mjs
  turbopack: { root: import.meta.dirname },
  poweredByHeader: false,
  experimental: { inlineCss: true }, // avoids a render-blocking request on mobile
};

export default config;
