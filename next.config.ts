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
