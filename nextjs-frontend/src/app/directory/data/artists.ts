import finder from "@/app/reactedge/contracts/sellerfinder.json";

export type Artist = (typeof finder.data.sellers)[number] & { website?: string };
export const artists: readonly Artist[] = finder.data.sellers;
