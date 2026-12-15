import type { NextConfig } from "next";

const isStaticExport = process.env.STATIC_EXPORT === "true";

const nextConfig: NextConfig = {
  output: isStaticExport ? "export" : undefined,
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: isStaticExport,
  },
  poweredByHeader: false,
  ...(!isStaticExport
    ? {
        async rewrites() {
          return {
            beforeFiles: [
              { source: "/highspeed/staff", destination: "/highspeed/index.html" },
              { source: "/highspeed/open", destination: "/highspeed/index.html" },
              { source: "/highspeed", destination: "/highspeed/index.html" },
              { source: "/highspeed/api", destination: "/api/highspeed?hs=api" },
              { source: "/highspeed/events", destination: "/api/highspeed?hs=events" },
              { source: "/highspeed/health", destination: "/api/highspeed?hs=health" },
              { source: "/highspeed/track/:key", destination: "/api/highspeed?hs=track&key=:key" },
              { source: "/highspeed/auth/google", destination: "/api/highspeed?hs=auth/google" },
              { source: "/highspeed/auth/google/callback", destination: "/api/highspeed?hs=auth/google/callback" },
              {
                source: "/athar_demo",
                destination: "/athar_demo/index.html",
              },
              {
                source: "/athar_demo/",
                destination: "/athar_demo/index.html",
              },
            ],
          };
        },
      }
    : {}),
};

export default nextConfig;
