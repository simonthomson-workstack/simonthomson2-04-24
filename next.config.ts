import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  allowedDevOrigins: ["83c66545-62aa-4d8b-8088-ba933447d4c2-00-1yvcnqesyotf5.kirk.replit.dev"],
  trailingSlash: false,
  serverExternalPackages: ["nodemailer", "pg"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
};

export default nextConfig;
