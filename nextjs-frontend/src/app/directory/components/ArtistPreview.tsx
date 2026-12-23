import type { Artist } from "../data/artists";

// SellerListing receives its first results via browser events after hydration.
export default function ArtistPreview({ artists }: { artists: Artist[] }) {
  return (
    <div className="artist-results__widget">
      <section className="reactedge-sellerlisting" aria-label="Local artists">
        <ul className="sellerGrid">
          {artists.map((artist) => (
            <li className="sellerCard" key={artist.id}>
              <span className="sellerCategory">{artist.category}</span>
              <h3>{artist.name}</h3>
              <p>{artist.description}</p>
              {artist.website && <a href={artist.website}>Visit {artist.name}</a>}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
