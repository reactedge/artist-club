"use client";

import type { Member } from "../data/readMembers";
import { createContext, useContext, type ReactNode } from "react";
import { useBookmarks } from "../hooks/useBookmarks";
import { useDirectoryView } from "../hooks/useDirectoryView";

function useDirectoryState(members: Member[]) {
  const bookmarks = useBookmarks(members);
  const view = useDirectoryView(members);
  return { members, ...bookmarks, ...view };
}

const DirectoryContext = createContext<ReturnType<typeof useDirectoryState> | null>(
  null,
);

export default function DirectoryProvider({ members, children }: { members: Member[]; children: ReactNode }) {
  const state = useDirectoryState(members);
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
