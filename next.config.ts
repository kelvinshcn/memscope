import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/memscope',
  images: {
    unoptimized: true,
  },
  // Ensure we can import JS files from outside if needed, but they are in project
};

export default nextConfig;
