import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/kitchen",
        destination: "/services/kitchen",
        permanent: true,
      },
      {
        source: "/bathroom",
        destination: "/services/bathroom",
        permanent: true,
      },
      {
        source: "/bathroom-1",
        destination: "/services/bathroom",
        permanent: true,
      },
      {
        source: "/basement",
        destination: "/services/basement",
        permanent: true,
      },
      {
        source: "/residential",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/residential-1",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/commercial",
        destination: "/services",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;