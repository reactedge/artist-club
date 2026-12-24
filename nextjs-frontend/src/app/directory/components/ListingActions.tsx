import Link from "next/link";
import { Flag, Store } from "lucide-react";
import type { Artist } from "../data/artists";
import "@/styles/directory/report.css";

export default function ListingActions({ artist }: { artist: Pick<Artist, "id" | "name"> }) {
  const query = `?artist=${encodeURIComponent(artist.id)}`;

  return (
    <div className="tc-listing-actions">
      <Link
        className="tc-report"
        href={`/report${query}`}
        prefetch={false}
        aria-label={`Report an issue with ${artist.name}`}
      >
        <Flag size={15} aria-hidden />
        Report an issue
      </Link>
      <Link
        className="tc-claim"
        href={`/claim${query}`}
        prefetch={false}
        aria-label={`Claim my business, ${artist.name}`}
      >
        <Store size={15} aria-hidden />
        Claim my business
      </Link>
    </div>
  );
}
