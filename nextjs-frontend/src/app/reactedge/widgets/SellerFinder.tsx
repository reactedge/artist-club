"use client";

import { Widget } from "@reactedge/sellerfinder";
import { WidgetComponent as Preview } from "@reactedge/sellerfinder/ssr";
import contract from "../contracts/sellerfinder.json";
import WidgetHost from "../WidgetHost";

export default function SellerFinder({ styles }: { styles: string }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY;
  const preview = <Preview data={{ ...contract.data, collapsedListingLabel: "Artists" }} label="Local artists" />;
  if (!apiKey) return preview;

  function mount(container: HTMLDivElement) {
    Widget({ container, contract, runtime: { integrations: { googleMaps: { apiKey } } } });
    const theme = document.createElement("style");
    theme.textContent = styles;
    container.shadowRoot?.append(theme);
  }

  return (
    <WidgetHost mount={mount} readySelector=".sellerSearchForm">
      {preview}
    </WidgetHost>
  );
}
