type ListingSeller = {
  id: string;
  name: string;
  category: string;
  categories?: string[];
  description?: string;
  website?: string;
};

export function connectBookmarks(sellerIds: string[], toggle: (id: string) => void) {
  function publishBookmarks() {
    window.dispatchEvent(new CustomEvent("reactedge:bookmarks", {
      detail: { sellerIds },
    }));
  }

  function onToggle(event: Event) {
    if (event instanceof CustomEvent && typeof event.detail?.sellerId === "string") {
      toggle(event.detail.sellerId);
    }
  }

  window.addEventListener("reactedge:request-bookmarks", publishBookmarks);
  window.addEventListener("reactedge:bookmark-seller", onToggle);
  publishBookmarks();
  return () => {
    window.removeEventListener("reactedge:request-bookmarks", publishBookmarks);
    window.removeEventListener("reactedge:bookmark-seller", onToggle);
  };
}

export function connectSellerResults(sellers: readonly ListingSeller[], onSearch?: () => void) {
  // Seed the listing until the finder has a search result to replay.
  const initialResults = { sellers };
  function publishInitialResults() {
    window.dispatchEvent(new CustomEvent("reactedge:seller-results", {
      detail: initialResults,
    }));
  }

  function onResults(event: Event) {
    if (!(event instanceof CustomEvent) || !Array.isArray(event.detail?.sellers)) return;
    if (event.detail === initialResults) return;
    window.removeEventListener("reactedge:request-seller-results", publishInitialResults);
    onSearch?.();
  }

  window.addEventListener("reactedge:seller-results", onResults);
  window.addEventListener("reactedge:request-seller-results", publishInitialResults);
  publishInitialResults();
  return () => {
    window.removeEventListener("reactedge:seller-results", onResults);
    window.removeEventListener("reactedge:request-seller-results", publishInitialResults);
  };
}

export function toggleBookmark(sellerId: string) {
  window.dispatchEvent(new CustomEvent("reactedge:bookmark-seller", {
    detail: { sellerId },
  }));
}
