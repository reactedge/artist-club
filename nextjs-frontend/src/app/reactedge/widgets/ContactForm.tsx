"use client";

import { useState } from "react";
import { Widget } from "@reactedge/contactus";
import { WidgetComponent as Preview } from "@reactedge/contactus/ssr";
import contact from "../contracts/contactus/default.json";
import WidgetHost from "../WidgetHost";

const siteKey = process.env.NEXT_PUBLIC_CLOUDFLARE_KEY ?? "";

const reportCategories = [
  { value: "report-incorrect", label: "Incorrect business information" },
  { value: "report-closed", label: "Business no longer trading" },
  { value: "report-removal", label: "Request removal of this listing" },
  { value: "report-other", label: "Other issue" },
];

const declaration = "I confirm that I am authorised to represent this business.";

const claimCategories = [
  { value: "claim-owner", label: "Business owner" },
  { value: "claim-representative", label: "Authorised representative" },
  { value: "claim-authorised", label: declaration },
];

type Listing = { id: string; name: string; kind: "claim" | "report" };

export default function ContactForm({ listing }: { listing?: Listing }) {
  const [ready, setReady] = useState(false);
  const claim = listing?.kind === "claim";
  const contract = listing
    ? {
        ...contact,
        data: {
          ...contact.data,
          title: claim ? "Your claim" : "Listing details",
          intro: claim
            ? "Choose an option and tell us how you’re connected to the business."
            : "Choose a reason and tell us what needs to change.",
          endpoint: `${contact.data.endpoint}?artist=${encodeURIComponent(listing.id)}`,
          categories: claim ? claimCategories : reportCategories,
          fields: claim
            ? [...contact.data.fields, { name: "authorised", label: "Authorisation" }]
            : contact.data.fields,
        },
      }
    : contact;

  function mount(container: HTMLDivElement) {
    Widget({ container, contract, runtime: { integrations: { cloudflare: { siteKey } } } });
  }

  function prepareListing(form: Element) {
    form.id = "listing-enquiry";
    const reason = form.querySelector("select");
    if (reason) reason.required = true;
    setReady(true);
  }

  return (
    <>
      {listing && (
        <label className="tc-report-business">
          Business name
          <input form="listing-enquiry" name="artistName" value={listing.name} readOnly />
        </label>
      )}
      {claim && (
        <label className="tc-claim-confirm">
          <input
            type="checkbox"
            form="listing-enquiry"
            required
            disabled={!ready}
            onChange={(event) => syncAuthorisation(event.currentTarget)}
          />
          {declaration}
        </label>
      )}
      <WidgetHost
        mount={mount}
        readySelector="[data-contact-form]"
        onReady={listing ? prepareListing : undefined}
      >
        <Preview contract={contract} />
      </WidgetHost>
      {siteKey && <div id="contactus-turnstile" />}
    </>
  );
}

// ContactUs accepts string fields only. Forward the checkbox state through
// its controlled input so the API receives an explicit confirmation.
function syncAuthorisation(checkbox: HTMLInputElement) {
  const field = checkbox.form?.querySelector<HTMLInputElement>('[data-field-name="authorised"]');
  if (!field) return;
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
  setter?.call(field, checkbox.checked ? "true" : "");
  field.dispatchEvent(new Event("input", { bubbles: true }));
}
