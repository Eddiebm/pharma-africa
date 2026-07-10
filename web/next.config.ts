import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  transpilePackages: ["@core/design-system"],
  experimental: { externalDir: true },
  turbopack: { root: "/Users/eddiebannerman-menson/Documents" },
};

export default nextConfig;
