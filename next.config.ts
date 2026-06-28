import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the Prisma client + pg driver out of the bundler; they run in Node.
  serverExternalPackages: ["@prisma/client", "@prisma/adapter-pg", "pg"],
};

export default nextConfig;
