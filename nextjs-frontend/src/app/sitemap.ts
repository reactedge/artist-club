import { helpTopics } from "@/lib/help";
import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = getSiteUrl();

    return [
        { url: baseUrl },
        ...helpTopics.map(({ url }) => ({ url: baseUrl + url })),
        { url: `${baseUrl}/contact` },
        { url: `${baseUrl}/privacy` },
    ];
}
