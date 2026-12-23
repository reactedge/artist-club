import { getArtists } from "@/app/directory/data/artists";

export async function GET() {
  try {
    return Response.json(await getArtists());
  } catch {
    return Response.json({ error: "Artist directory unavailable" }, { status: 503 });
  }
}
