import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Static hosts have no Next image optimizer; components already pass unoptimized.
  images: { unoptimized: true },
};

export default nextConfig;
