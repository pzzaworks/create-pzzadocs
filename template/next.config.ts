import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // The content source reads content/docs from disk at request time, a path Next.js cannot trace.
  // Listing it here copies the folder into standalone and serverless builds as well.
  outputFileTracingIncludes: {
    "/**": ["./content/**/*"],
  },
};

export default nextConfig;
