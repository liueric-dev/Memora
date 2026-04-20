import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // API base URL can be overridden by environment variable
  env: {
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || "",
  },
};

export default nextConfig;
