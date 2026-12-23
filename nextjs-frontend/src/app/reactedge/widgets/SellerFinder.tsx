"use client";

import { Widget } from "@reactedge/sellerfinder";
import { WidgetComponent as Preview } from "@reactedge/sellerfinder/ssr";
import contract from "../contracts/sellerfinder.json";
import WidgetHost from "../WidgetHost";

export default function SellerFinder({ styles }: { styles: string }) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY;
  if (!apiKey) return <a href="#artists">Browse local artists</a>;
  const runtime = {
    integrations: { googleMaps: { apiKey }, directoryApi: { url: "/api/members" } },
  };

  function mount(container: HTMLDivElement) {
    Widget({ container, contract, runtime });
    const theme = document.createElement("style");
    theme.textContent = styles;
    container.shadowRoot?.append(theme);
  }

  return (
    <WidgetHost mount={mount} readySelector='.sellerSearchForm, [role="alert"], p[role="status"]'>
      <Preview contract={contract} />
    </WidgetHost>
  );
}
