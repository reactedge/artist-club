"use client";

import { Bookmark } from "lucide-react";
import { useDirectory } from "../../context/DirectoryProvider";
import { bookmarkModel } from "../../data/bookmarkModel";

export default function SavedButton() {
  const { saved, bookmarksReady, savedOnly, showSaved } = useDirectory();

  return (
    <button
      type="button"
      aria-label={`Saved artists (${saved.length})`}
      aria-pressed={savedOnly}
      onClick={() => showSaved(!savedOnly)}
    >
      <Bookmark size={18} aria-hidden="true" />
      <span className="tc-saved-label">Saved</span>
      <span className="tc-saved-count" suppressHydrationWarning>
        {bookmarksReady && saved.length > 0 ? saved.length : ""}
      </span>
      {!bookmarksReady && <script dangerouslySetInnerHTML={{ __html: bookmarkModel.initialCountScript }} />}
    </button>
  );
}
