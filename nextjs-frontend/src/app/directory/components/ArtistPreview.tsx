import ListingActions from "./ListingActions";
import { verificationNotice } from "../data/artistDescription";
import type { Artist } from "../data/artists";

// SellerListing receives its first results via browser events after hydration.
export default function ArtistPreview({ artists }: { artists: Artist[] }) {
  return (
    <div className="artist-results__widget">
      <section className="reactedge-sellerlisting" aria-label="UK artists">
        <ul className="sellerGrid">
          {artists.map((artist) => (
            <li className="sellerCard" key={artist.id}>
              {!artist.verified && <div className="artist-notice">{verificationNotice}</div>}
              <span className="sellerCategory">{artist.category}</span>
              <h3>{artist.name}</h3>
              <p>{artist.description}</p>
              {artist.website && <a href={artist.website}>Visit {artist.name}</a>}
              <ListingActions artist={artist} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
