import { createBrowserStorage } from "@/lib/browserStorage";
import type { Member } from "./readMembers";

const key = "artist-club:saved";
const storage = createBrowserStorage(key, "");

export function createBookmarkModel(members: Member[]) {
  // Legacy entries use website URLs. Match each seller at most once.
  const sellerKeys = members.map(({ id, website }) => website ? [id, website] : [id]);

  function savedSellers(stored: string | null) {
    const keys = new Set(stored?.split("|"));
    return members.filter((_, index) => sellerKeys[index].some(key => keys.has(key)));
  }

  function update(id: string, action: "toggle" | "remove") {
    if (!members.some(seller => seller.id === id)) return;
    const ids = new Set(savedSellers(storage.read()).map(seller => seller.id));
    if (action === "remove" || ids.has(id)) ids.delete(id);
    else ids.add(id);
    storage.write([...ids].join("|"));
  }

  // The parser can display the count before React subscribes to browser storage.
  const initialCountScript = `
    try {
      const saved = new Set((localStorage.getItem(${JSON.stringify(key)}) || "").split("|"));
      const sellers = ${JSON.stringify(sellerKeys).replaceAll("<", "\\u003c")};
      const count = sellers.filter(keys => keys.some(key => saved.has(key))).length;
      if (count) document.currentScript.previousElementSibling.textContent = count;
    } catch {}
  `;

  return {
    subscribe: storage.subscribe,
    getSnapshot: () => storage.read() ?? "",
    getServerSnapshot: () => null,
    isTemporary: storage.isTemporary,
    savedSellers,
    toggle: (id: string) => update(id, "toggle"),
    remove: (id: string) => update(id, "remove"),
    initialCountScript,
  };
}
