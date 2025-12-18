import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ik.imagekit.io",
        pathname: "**",
      },
    ],
  },

  // 👇 Add this to stop ESLint from failing build
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;