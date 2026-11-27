import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/api/days/*/photo": ["./content/advent/photos/**/*"],
  },
};

export default nextConfig;
