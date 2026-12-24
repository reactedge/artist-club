import "server-only";
import { z } from "zod";

const artist = z.object({
  id: z.string().trim().min(1).regex(/^[^|]+$/),
  name: z.string().trim().min(1),
  category: z.string().trim().min(1),
  categories: z.array(z.string()).default([]),
  description: z.string().default(""),
  website: z.httpUrl().nullish().transform(value => value ?? undefined),
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  verified: z.boolean().catch(false),
  rating: z.number().min(0).max(5).optional(),
});

export type Artist = z.infer<typeof artist>;
const catalogue = z.array(artist).refine(rows => new Set(rows.map(row => row.id)).size === rows.length);

async function fetchArtists() {
  // Read at server runtime so Next.js doesn't inline the build environment.
  const { NEXT_PUBLIC_SELLERFINDER_URL } = process.env;
  const url =
    NEXT_PUBLIC_SELLERFINDER_URL?.trim() || "http://127.0.0.1:8100/members?directory=artmosaic";
  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(5000) });
  if (!response.ok) throw new Error(`Directory returned HTTP ${response.status}`);
  return catalogue.parse(await response.json());
}

// Share concurrent reads and cache only validated snapshots for one hour.
let snapshot: { expires: number; artists: Promise<Artist[]> } | undefined;

export function getArtists() {
  if (!snapshot || snapshot.expires <= Date.now()) {
    snapshot = {
      expires: Date.now() + 3_600_000,
      artists: fetchArtists().catch(error => {
        snapshot = undefined;
        throw error;
      }),
    };
  }
  return snapshot.artists;
}
