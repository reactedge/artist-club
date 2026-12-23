"use client";

import { Widget } from "@reactedge/sellerfinder";
import { WidgetComponent as Preview } from "@reactedge/sellerfinder/ssr";
import { useDirectory } from "@/app/directory/context/DirectoryProvider";
import config from "../contracts/sellerfinder.json";
import WidgetHost from "../WidgetHost";

export default function SellerFinder({ styles }: { styles: string }) {
  const { artists } = useDirectory();
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY;
  if (!apiKey || !artists?.length) return <a href="#artists">Browse local artists</a>;
  const contract = { ...config, data: { ...config.data, sellers: artists } };
  const runtime = { integrations: { googleMaps: { apiKey } } };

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
