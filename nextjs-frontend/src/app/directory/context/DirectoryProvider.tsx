"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useBookmarks } from "../hooks/useBookmarks";
import { useDirectoryView } from "../hooks/useDirectoryView";
import type { Artist } from "../data/artists";

const empty: Artist[] = [];

function useDirectoryState(artists: Artist[] | null) {
  const bookmarks = useBookmarks(artists ?? empty);
  const view = useDirectoryView(artists ?? empty);
  return { artists, ...bookmarks, ...view };
}

const DirectoryContext = createContext<ReturnType<typeof useDirectoryState> | null>(
  null,
);

export default function DirectoryProvider({ artists, children }: { artists: Artist[] | null; children: ReactNode }) {
  const state = useDirectoryState(artists);
  return (
    <DirectoryContext.Provider value={state}>
      {children}
    </DirectoryContext.Provider>
  );
}

export function useDirectory() {
  const state = useContext(DirectoryContext);
  if (!state) throw new Error("useDirectory requires a DirectoryProvider");
  return state;
}
