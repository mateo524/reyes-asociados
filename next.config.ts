import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/reyes-asociados",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
