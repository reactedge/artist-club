"use client";

import { Widget } from "@reactedge/sellerfinder";
import { WidgetComponent as Preview } from "@reactedge/sellerfinder/ssr";
import { useDirectory } from "../../directory/context/DirectoryProvider";
import settings from "../contracts/sellerfinder.json";
import WidgetHost from "../WidgetHost";

export default function SellerFinder({ styles }: { styles: string }) {
  const { members } = useDirectory();
  const contract = { ...settings, data: { ...settings.data, sellers: members } };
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
