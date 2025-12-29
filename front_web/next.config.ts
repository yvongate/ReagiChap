import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fix multiple lockfiles warning
  experimental: {
    turbo: {
      root: '../',
    },
  },
};

export default nextConfig;
