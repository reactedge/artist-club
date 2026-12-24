// Next.js substitutes these public settings when building the browser bundle.
const sellerFinderUrl = process.env.NEXT_PUBLIC_SELLERFINDER_URL?.trim();
const apiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY?.trim();

export const mapRuntime =
  apiKey && sellerFinderUrl
    ? { integrations: { googleMaps: { apiKey }, directoryApi: { url: sellerFinderUrl } } }
    : undefined;
