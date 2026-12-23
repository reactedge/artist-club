import { createBrowserStorage } from "@/lib/browserStorage";

const storage = createBrowserStorage("artist-club:saved", "");

export function bookmarkKeys(stored: string | null) {
  return new Set(stored ? stored.split("|").filter(Boolean) : []);
}

export const bookmarkModel = {
  subscribe: storage.subscribe,
  getSnapshot: () => storage.read() ?? "",
  getServerSnapshot: () => null,
  isTemporary: storage.isTemporary,
  update(id: string, action: "toggle" | "remove", resolve: (keys: Set<string>) => string[]) {
    const ids = new Set(resolve(bookmarkKeys(storage.read())));
    if (action === "remove" || ids.has(id)) ids.delete(id);
    else ids.add(id);
    storage.write([...ids].join("|"));
  },
};
