import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: every route is prerendered, so it can be served by Cloudflare Workers static assets.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
