import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  basePath: '/car-scroll-animation',
  assetPrefix: '/car-scroll-animation/',
};

export default nextConfig;
