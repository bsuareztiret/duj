import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/duj",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
