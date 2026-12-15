import { useEffect, useMemo, useSyncExternalStore } from "react";
import { bookmarkModel } from "../data/bookmarkModel";
import { connectBookmarks } from "../integrations/directoryEvents";

export function useBookmarks() {
  const stored = useSyncExternalStore(
    bookmarkModel.subscribe,
    bookmarkModel.getSnapshot,
    bookmarkModel.getServerSnapshot,
  );
  const saved = useMemo(() => bookmarkModel.savedSellers(stored), [stored]);

  useEffect(() => connectBookmarks(
    saved.map(seller => seller.id),
    bookmarkModel.toggle,
  ), [saved]);

  return {
    saved,
    bookmarksReady: stored !== null,
    removeBookmark: bookmarkModel.remove,
    temporary: saved.length > 0 && bookmarkModel.isTemporary(),
  };
}
