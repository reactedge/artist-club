import { useCallback, useEffect, useMemo, useSyncExternalStore } from "react";
import type { Artist } from "../data/artists";
import { bookmarkKeys, bookmarkModel } from "../data/bookmarkModel";
import { connectBookmarks } from "../integrations/directoryEvents";

export function useBookmarks(artists: Artist[] | null) {
  const stored = useSyncExternalStore(
    bookmarkModel.subscribe,
    bookmarkModel.getSnapshot,
    bookmarkModel.getServerSnapshot,
  );
  const keys = useMemo(() => bookmarkKeys(stored), [stored]);
  const byId = useMemo(() => new Map(artists?.map((artist) => [artist.id, artist])), [artists]);

  const resolve = useCallback(
    (keys: Set<string>) => {
      // Only legacy website bookmarks require a catalogue scan.
      if ([...keys].some((key) => /^https?:\/\//i.test(key))) {
        return (artists ?? [])
          .filter(({ id, website }) => keys.has(id) || (website && keys.has(website)))
          .map((artist) => artist.id);
      }
      return [...keys].filter((id) => byId.has(id));
    },
    [artists, byId],
  );

  const ids = useMemo(() => resolve(keys), [resolve, keys]);
  useEffect(
    () =>
      connectBookmarks(ids, (id) => {
        if (byId.has(id)) bookmarkModel.update(id, "toggle", resolve);
      }),
    [byId, ids, resolve],
  );

  return {
    saved: ids.map((id) => byId.get(id)!),
    savedCount: artists ? ids.length : keys.size,
    bookmarksReady: stored !== null,
    removeBookmark: (id: string) => bookmarkModel.update(id, "remove", resolve),
    temporary: ids.length > 0 && bookmarkModel.isTemporary(),
  };
}
