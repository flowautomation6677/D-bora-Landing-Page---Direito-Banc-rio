import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/direitobancario",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
