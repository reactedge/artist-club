import { useEffect, useMemo, useSyncExternalStore } from "react";
import type { Artist } from "../data/artists";
import { createBookmarkModel } from "../data/bookmarkModel";
import { connectBookmarks } from "../integrations/directoryEvents";

export function useBookmarks(artists: Artist[]) {
  const bookmarkModel = useMemo(() => createBookmarkModel(artists), [artists]);
  const stored = useSyncExternalStore(
    bookmarkModel.subscribe,
    bookmarkModel.getSnapshot,
    bookmarkModel.getServerSnapshot,
  );
  const saved = useMemo(() => bookmarkModel.savedSellers(stored), [bookmarkModel, stored]);

  useEffect(() => connectBookmarks(
    saved.map(seller => seller.id),
    bookmarkModel.toggle,
  ), [bookmarkModel, saved]);

  return {
    saved,
    initialCountScript: bookmarkModel.initialCountScript,
    bookmarksReady: stored !== null,
    removeBookmark: bookmarkModel.remove,
    temporary: saved.length > 0 && bookmarkModel.isTemporary(),
  };
}
