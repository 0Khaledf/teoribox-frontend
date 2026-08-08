import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pub-a981f7fafe3c46e98d60519aae806cf8.r2.dev",
      },
      {
        protocol: "https",
        hostname: "teoribox-stagging.runasp.net",
      },
    ],
  },
};

export default nextConfig;