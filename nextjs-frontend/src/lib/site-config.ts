export function getSiteUrl(): string {
    const siteUrl = process.env.SITE_URL;

    if (!siteUrl) {
        throw new Error("SITE_URL environment variable is required");
    }

    return siteUrl.replace(/\/+$/, "");
}