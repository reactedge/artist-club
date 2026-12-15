"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useBookmarks } from "../hooks/useBookmarks";
import { useDirectoryView } from "../hooks/useDirectoryView";

function useDirectoryState() {
  const bookmarks = useBookmarks();
  const view = useDirectoryView();
  return { ...bookmarks, ...view };
}

const DirectoryContext = createContext<ReturnType<typeof useDirectoryState> | null>(
  null,
);

export default function DirectoryProvider({ children }: { children: ReactNode }) {
  const state = useDirectoryState();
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
