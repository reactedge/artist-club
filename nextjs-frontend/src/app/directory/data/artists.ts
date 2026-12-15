import finder from "../../../../../reactedge/trader/manifests/artistfinder.json";

export type Artist = (typeof finder.contract.data.sellers)[number] & { website?: string };
export const artists: readonly Artist[] = finder.contract.data.sellers;
