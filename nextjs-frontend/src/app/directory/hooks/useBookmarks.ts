import type { Member } from "../data/readMembers";
import { useEffect, useMemo, useSyncExternalStore } from "react";
import { createBookmarkModel } from "../data/bookmarkModel";
import { connectBookmarks } from "../integrations/directoryEvents";

export function useBookmarks(members: Member[]) {
  const bookmarkModel = useMemo(() => createBookmarkModel(members), [members]);
  const stored = useSyncExternalStore(
    bookmarkModel.subscribe,
    bookmarkModel.getSnapshot,
    bookmarkModel.getServerSnapshot,
  );
  const saved = useMemo(() => bookmarkModel.savedSellers(stored), [stored, bookmarkModel]);

  useEffect(() => connectBookmarks(
    saved.map(seller => seller.id),
    bookmarkModel.toggle,
  ), [saved, bookmarkModel]);

  return {
    bookmarkModel,
    saved,
    bookmarksReady: stored !== null,
    removeBookmark: bookmarkModel.remove,
    temporary: saved.length > 0 && bookmarkModel.isTemporary(),
  };
}
