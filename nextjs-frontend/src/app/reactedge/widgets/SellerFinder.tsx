"use client";

import { Widget } from "@reactedge/sellerfinder";
import { WidgetComponent as Preview } from "@reactedge/sellerfinder/ssr";
import contract from "../contracts/sellerfinder.json";
import { mapRuntime } from "../runtime";
import WidgetHost from "../WidgetHost";

export default function SellerFinder({ styles }: { styles: string }) {
  if (!mapRuntime) return <a href="#artists">Browse UK artists</a>;

  function mount(container: HTMLDivElement) {
    Widget({ container, contract, runtime: mapRuntime });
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
