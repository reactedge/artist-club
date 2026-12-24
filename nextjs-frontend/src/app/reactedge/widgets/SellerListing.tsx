"use client";

import { WidgetComponent } from "@reactedge/sellerlisting";
import { noticePrefix, verificationNotice } from "@/app/directory/data/artistDescription";
import contract from "../contracts/sellerlisting.json";

// SellerListing only accepts plain text. Wrap the status line separately
// whenever a search or speciality filter renders new descriptions.
function markNotices(root: HTMLDivElement) {
  function refresh() {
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

  const observer = new MutationObserver(refresh);
  observer.observe(root, { subtree: true, childList: true, characterData: true });
  refresh();
  return () => observer.disconnect();
}

export default function SellerListing() {
  return (
    <div ref={markNotices}>
      <WidgetComponent contract={contract} />
    </div>
  );
}
