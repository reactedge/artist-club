"use client";

import { Bookmark } from "lucide-react";
import { useDirectory } from "../../context/DirectoryProvider";

export default function SavedButton() {
  const { savedCount, savedOnly, showSaved } = useDirectory();

  return (
    <button
      type="button"
      aria-label={`Saved artists (${savedCount})`}
      aria-pressed={savedOnly}
      onClick={() => showSaved(!savedOnly)}
    >
      <Bookmark size={18} aria-hidden="true" />
      <span className="tc-saved-label">Saved</span>
      <span className="tc-saved-count">{savedCount || ""}</span>
    </button>
  );
}
