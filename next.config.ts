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
        destination: "/services/full-home",
        permanent: true,
      },
      {
        source: "/residential-1",
        destination: "/services/full-home",
        permanent: true,
      },
      {
        source: "/commercial",
        destination: "/services/commercial",
        permanent: true,
      },
      // Safety-net aliases for common old links
      {
        source: "/about-us",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/#free-estimate",
        permanent: true,
      },
      {
        source: "/contact-us",
        destination: "/#free-estimate",
        permanent: true,
      },
      {
        source: "/gallery",
        destination: "/projects",
        permanent: true,
      },
      {
        source: "/portfolio",
        destination: "/projects",
        permanent: true,
      },
      {
        source: "/laundry",
        destination: "/services/laundry",
        permanent: true,
      },
      {
        source: "/handyman",
        destination: "/services/handyman",
        permanent: true,
      },
      {
        source: "/painting",
        destination: "/services/painting",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;