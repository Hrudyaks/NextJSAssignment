import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    domains: ["via.placeholder.com",'encrypted-tbn0.gstatic.com'],
  },
};

export default nextConfig;
