import type { NextConfig } from "next";

const pagesExport = process.env.PAGES_EXPORT === "1";
const basePath = pagesExport ? "/kanscope" : "";

const nextConfig: NextConfig = {
  serverExternalPackages: ["postgres"],
  ...(pagesExport
    ? {
        output: "export" as const,
        basePath,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
};

export default nextConfig;
