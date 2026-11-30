import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site 100% estático (ver docs/arquitetura.md): o build gera a pasta out/.
  output: "export",
  trailingSlash: true,
  // Para publicar em subcaminho (ex.: GitHub Pages em /bitlang), defina NEXT_PUBLIC_BASE_PATH.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
