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
    },
    images: {
      remotePatterns: [
        {
          protocol: "https",
          hostname: "images.unsplash.com",
          pathname: "/photo-1579783902614-a3fb3927b6a5",
        },
        {
          protocol: "https",
          hostname: "www.reactedge.net",
          pathname:
            "/wp-content/themes/digitalrisedorset/images/**",
        },
      ],
    },
  };
}
