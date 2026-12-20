"use client";

import { Widget } from "@reactedge/megamenu";
import { WidgetComponent as Preview } from "@reactedge/megamenu/ssr";
import contract from "../contracts/megamenu/default.json";
import bootstrap from "../contracts/megamenu/data.json";
import WidgetHost from "../WidgetHost";

function mount(container: HTMLDivElement) {
  Widget({ container, contract, bootstrap });
}

export default function MegaMenu() {
  return (
    <WidgetHost mount={mount} readySelector=".megamenu, .menu-toggle">
      <Preview contract={contract} bootstrap={bootstrap} />
    </WidgetHost>
  );
}
