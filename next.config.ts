import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  compress: true,
  devIndicators: false,
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/admin",
        destination: "/dealer/login",
        permanent: false,
      },
      {
        source: "/admin/:path*",
        destination: "/dealer/login",
        permanent: false,
      },
      {
        source: "/login",
        destination: "/dealer/login",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;