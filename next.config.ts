import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/lead-magnets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/inicicion",
        destination: "/iniciacion",
        permanent: false,
      },
      {
        source: "/inicacion",
        destination: "/iniciacion",
        permanent: false,
      },
      {
        source: "/entre-ciclos",
        destination: "/entre-dos-ciclos",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
