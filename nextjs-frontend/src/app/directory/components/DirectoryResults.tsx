"use client";

import SavedTraders from "./SavedTraders";
import type { ReactNode } from "react";
import { useDirectory } from "../context/DirectoryProvider";

export default function DirectoryResults({ children }: { children: ReactNode }) {
  const { savedOnly, temporary } = useDirectory();
  return (
    <div id="trades" tabIndex={-1}>
      <div id="saved">
        {temporary && (
          <p role="status">Browser storage is unavailable. Bookmarks will only last until you reload.</p>
        )}
        {savedOnly && <SavedTraders />}
      </div>
      {/* Keep the widget mounted so returning restores the same filtered results. */}
      <div hidden={savedOnly}>{children}</div>
    </div>
  );
}
