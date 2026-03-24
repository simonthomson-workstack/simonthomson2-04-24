import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  trailingSlash: false,
  serverExternalPackages: ["nodemailer", "pg"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
  async redirects() {
    return [
      {
        source: "/partners/GPHR",
        destination: "/partners/gphr",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
