import { useDirectory } from "../context/DirectoryProvider";
import SavedArtistCard from "./SavedArtists/SavedArtistCard";

export default function SavedArtists() {
  const { saved, showSaved, removeBookmark } = useDirectory();
  return (
    <section className="tc-saved" aria-labelledby="saved-title">
      <div className="tc-heading">
        <h2 id="saved-title">Saved artists</h2>
        <button onClick={() => showSaved(false)}>Back to results</button>
      </div>
      <p role="status">
        {saved.length
          ? `${saved.length} ${saved.length === 1 ? "artist" : "artists"} saved in this browser.`
          : "No saved artists yet. Select Save on an artist to add them here."}
      </p>
      <div className="tc-cards">
        {saved.map(artist => (
          <SavedArtistCard key={artist.id} artist={artist} onRemove={removeBookmark} />
        ))}
      </div>
    </section>
  );
}
