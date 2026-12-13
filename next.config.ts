import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // /v1 was the handwriting trial; it is now the default style at /.
  async redirects() {
    return [{ source: "/v1", destination: "/", permanent: false }];
  },
};

export default nextConfig;
