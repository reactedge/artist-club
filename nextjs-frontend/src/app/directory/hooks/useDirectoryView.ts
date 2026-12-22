import type { Member } from "../data/readMembers";
import { useEffect, useSyncExternalStore } from "react";
import { connectSellerResults } from "../integrations/directoryEvents";

function subscribeToView(refresh: () => void) {
  window.addEventListener("hashchange", refresh);
  return () => window.removeEventListener("hashchange", refresh);
}

function isSavedView() {
  return window.location.hash === "#saved";
}

function showSaved(only: boolean) {
  const target = only ? "saved" : "artists";
  window.location.hash = target;
  const results = document.getElementById(target);
  results?.focus({ preventScroll: true });
  results?.scrollIntoView();
}

export function useDirectoryView(members: Member[]) {
  const savedOnly = useSyncExternalStore(subscribeToView, isSavedView, () => false);

  useEffect(() => connectSellerResults(members, () => {
    if (isSavedView()) window.location.hash = "artists";
  }), [members]);

  return { savedOnly, showSaved };
}
