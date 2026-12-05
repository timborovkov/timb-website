import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  headers() {
    return ["/", "/workdelta", "/lineguard"].map((source) => ({
      source,
      headers: [{ key: "Link", value: '</llms.txt>; rel="describedby"' }],
    }));
  },
};

export default nextConfig;
