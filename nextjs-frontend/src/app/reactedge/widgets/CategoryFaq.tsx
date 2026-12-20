"use client";

import { Widget, type FaqItem } from "@reactedge/categoryfaq";
import { WidgetComponent as Preview } from "@reactedge/categoryfaq/ssr";
import contract from "../contracts/categoryfaq/default.json";
import WidgetHost from "../WidgetHost";

export default function CategoryFaq({ questions }: { questions: FaqItem[] }) {
  function mount(container: HTMLDivElement) {
    Widget({ container, contract, bootstrap: questions });
  }

  return (
    <WidgetHost mount={mount} readySelector=".categoryfaq__list">
      <Preview contract={contract} bootstrap={questions} />
    </WidgetHost>
  );
}
