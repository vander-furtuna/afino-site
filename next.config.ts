import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Página estática: `pnpm build` grava tudo em `out/`, sem servidor.
  output: "export",
  images: { unoptimized: true },
  experimental: { optimizePackageImports: ["@phosphor-icons/react"] },
};

export default nextConfig;
