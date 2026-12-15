import type { NextConfig } from "next";
import path from "node:path";

process.env.STORE_NAME = "artist-club";

export default async function nextConfig(): Promise<NextConfig> {
  const { default: widgetAliases } = await import("@reactedge/nextjs-adapter/widget-loaders");
  return {
    experimental: {
      agentFeedback: true,
    },
    turbopack: {
      root: path.resolve(process.cwd(), ".."),
      resolveAlias: widgetAliases(),
      rules: {
        "*.css": {
          loaders: ["@tailwindcss/turbopack"],
          as: "*.css",
        },
      },
    }
  };
}
