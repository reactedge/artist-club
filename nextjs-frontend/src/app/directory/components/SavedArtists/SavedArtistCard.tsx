import ListingActions from "../ListingActions";
import { BookmarkMinus } from "lucide-react";
import { verificationNotice } from "../../data/artistDescription";
import type { Artist } from "../../data/artists";

type CardProps = {
  artist: Artist;
  onRemove: (id: string) => void;
};

export default function SavedArtistCard({ artist, onRemove }: CardProps) {
  return (
    <article>
      <div className="artist-card-heading">
        <strong>{artist.category}</strong>
        {!artist.verified && <div className="artist-notice">{verificationNotice}</div>}
      </div>
      <h3>{artist.name}</h3>
      <p>{artist.description}</p>
      <button
        aria-label={`Remove ${artist.name} from saved artists`}
        onClick={() => onRemove(artist.id)}
      >
        <BookmarkMinus size={18} aria-hidden /> Remove
      </button>
      {artist.website && /^https?:\/\//i.test(artist.website) && (
        <a href={artist.website} target="_blank" rel="noopener noreferrer">
          Visit {artist.name}
        </a>
      )}
      <ListingActions artist={artist} />
    </article>
  );
}
