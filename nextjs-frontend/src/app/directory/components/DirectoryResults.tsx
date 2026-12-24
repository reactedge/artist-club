"use client";

import ArtistPreview from "./ArtistPreview";
import FeaturedMembers from "./FeaturedMembers";
import SavedArtists from "./SavedArtists";
import type { ReactNode } from "react";
import { useDirectory } from "../context/DirectoryProvider";

export default function DirectoryResults({ children }: { children: ReactNode }) {
  const { artists, bookmarksReady, savedOnly, temporary } = useDirectory();
  if (!artists) return (
    <form action="/" role="alert">
      Artist directory unavailable. <button type="submit">Try again</button>
    </form>
  );
  if (!artists.length) return <p role="status">No artists are available.</p>;

  return (
    <div className="artist-results__widget">
      <FeaturedMembers />
      {!bookmarksReady ? <ArtistPreview artists={artists} /> : (
        <>
          <div id="saved" tabIndex={-1}>
            {temporary && (
              <p role="status">Browser storage is unavailable. Bookmarks will only last until you reload.</p>
            )}
            {savedOnly && <SavedArtists />}
          </div>
          {/* Keep the widget mounted so returning restores the same filtered results. */}
          <div hidden={savedOnly}>{children}</div>
        </>
      )}
    </div>
  );
}
