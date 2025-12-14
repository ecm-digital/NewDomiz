import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Transpile Prisma generated files
  transpilePackages: ['@prisma/client'],
  // Add empty turbopack config to silence the warning
  turbopack: {},
};

export default nextConfig;
