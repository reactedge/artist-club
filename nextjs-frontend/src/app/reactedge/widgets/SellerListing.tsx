"use client";

import { WidgetComponent } from "@reactedge/sellerlisting";
import contract from "../contracts/sellerlisting.json";

// The package component subscribes to directory events after hydration.
export default function SellerListing() {
  return <WidgetComponent contract={contract} />;
}
