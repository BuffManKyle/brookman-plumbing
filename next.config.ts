import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
  },
  // Leaflet CSS needs to be imported — allow it in client bundles
  transpilePackages: [],
};

export default nextConfig;
