"use client";

import { Widget } from "@reactedge/contactus";
import { WidgetComponent as Preview } from "@reactedge/contactus/ssr";
import contract from "../contracts/contactus/default.json";
import WidgetHost from "../WidgetHost";

const siteKey = process.env.NEXT_PUBLIC_CLOUDFLARE_KEY ?? "";

function mount(container: HTMLDivElement) {
  Widget({ container, contract, runtime: { integrations: { cloudflare: { siteKey } } } });
}

export default function ContactForm() {
  return (
    <>
      <WidgetHost mount={mount} readySelector="[data-contact-form]">
        <Preview contract={contract} />
      </WidgetHost>
      {siteKey && <div id="contactus-turnstile" />}
    </>
  );
}
