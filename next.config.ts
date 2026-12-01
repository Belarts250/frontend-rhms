import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      {
        pathname: "/image.png",
        search: "?v=20261020",
      },
    ],
  },
};

export default nextConfig;
