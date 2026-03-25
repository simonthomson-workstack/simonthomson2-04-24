import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  allowedDevOrigins: ["782f6205-7b0f-48b8-b6fb-ce2bf3b634c5-00-c25k0hqnt1n3.janeway.replit.dev"],
  trailingSlash: false,
  serverExternalPackages: ["nodemailer", "pg"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
};

export default nextConfig;
