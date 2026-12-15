import finder from "../../../../../reactedge/artist-club/manifests/artistfinder.json";

export type Artist = (typeof finder.contract.data.sellers)[number] & { website?: string };
export const artists: readonly Artist[] = finder.contract.data.sellers;
