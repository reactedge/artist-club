"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import ListingActions from "@/app/directory/components/ListingActions";
import { useDirectory } from "@/app/directory/context/DirectoryProvider";
import type { Artist } from "@/app/directory/data/artists";
import { WidgetComponent } from "@reactedge/sellerlisting";
import { noticePrefix, verificationNotice } from "@/app/directory/data/artistDescription";
import contract from "../contracts/sellerlisting.json";

// SellerListing only accepts plain text. Wrap the status line separately
// whenever a search or speciality filter renders new descriptions.
function markNotices(root: HTMLDivElement) {
  for (const description of root.querySelectorAll(".sellerCard > p")) {
    if (description.firstElementChild) continue;
    const text = description.textContent ?? "";
    if (!text.startsWith(noticePrefix)) continue;

    const badge = document.createElement("span");
    badge.className = "artist-notice";
    badge.textContent = verificationNotice;
    description.replaceChildren(badge, text.slice(noticePrefix.length));
  }
}
type Target = { card: HTMLElement; artist: Artist };

function cardKey(name: string, category: string, website?: string) {
  return JSON.stringify([name, category, website ? new URL(website).href : ""]);
}

// SellerListing 1.0 has no card slot or ID in the DOM. Its category filter
// preserves result order even when multiple artists have identical labels.
function matchCards(root: HTMLElement, results: Artist[]) {
  const groups = new Map<string, Artist[]>();
  for (const artist of results) {
    const key = cardKey(artist.name, artist.category, artist.website);
    const group = groups.get(key) ?? [];
    group.push(artist);
    groups.set(key, group);
  }
  const targets: Target[] = [];
  for (const card of root.querySelectorAll<HTMLElement>(".sellerCard")) {
    const name = card.querySelector("header h3")?.textContent?.trim();
    const category = card.querySelector(".sellerCategory")?.textContent?.trim();
    if (!name || !category) continue;
    const website = card.querySelector<HTMLAnchorElement>(":scope > a[href]")?.href;
    const artist = groups.get(cardKey(name, category, website))?.shift();
    if (artist) targets.push({ card, artist });
  }
  return targets;
}

export default function SellerListing() {
  const { artists } = useDirectory();
  const root = useRef<HTMLDivElement>(null);
  const [targets, setTargets] = useState<Target[]>([]);
  useLayoutEffect(() => {
    const container = root.current;
    if (!container || !artists) return;
    const byId = new Map(artists.map((artist) => [artist.id, artist]));
    let results = artists;
    function onResults(event: Event) {
      if (!(event instanceof CustomEvent) || !Array.isArray(event.detail?.sellers)) return;
      results = event.detail.sellers.flatMap((item: Artist) => byId.get(item?.id) ?? []);
    }
    const refresh = () => {
      markNotices(container);
      const next = matchCards(container, results);
      setTargets((previous) =>
        previous.length === next.length &&
        previous.every(({ card, artist }, i) => card === next[i].card && artist === next[i].artist)
          ? previous
          : next,
      );
    };
    window.addEventListener("reactedge:seller-results", onResults);
    const observer = new MutationObserver(refresh);
    observer.observe(container, {
      subtree: true,
      childList: true,
      characterData: true,
      attributeFilter: ["href"],
    });
    const frame = requestAnimationFrame(refresh);
    return () => {
      window.removeEventListener("reactedge:seller-results", onResults);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [artists]);

  return (
    <div ref={root}>
      <WidgetComponent contract={contract} />
      {targets.map(({ card, artist }) =>
        createPortal(<ListingActions artist={artist} />, card, artist.id),
      )}
    </div>
  );
}
