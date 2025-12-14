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
  webpack: (config, { isServer }) => {
    if (isServer) {
      // Ensure Prisma client files are handled correctly
      config.externals = config.externals || []
      config.externals.push({
        '@prisma/client': 'commonjs @prisma/client',
      })
    }
    return config
  },
};

export default nextConfig;
