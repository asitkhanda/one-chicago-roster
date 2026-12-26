import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve images as committed files to avoid Vercel Image Optimization usage.
  // Resize new images to about 2x their display size before adding them.
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
