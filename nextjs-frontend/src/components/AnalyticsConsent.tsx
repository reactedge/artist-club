"use client";

import { CookieConsent } from "@reactedge/cookie-consent";
import { useRef } from "react";

function clearAnalyticsCookies() {
  // Google Analytics can set root-path cookies on the host or its parent domain.
  const labels = location.hostname.split(".");
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (!/^(?:_ga(?:_[A-Za-z0-9]+)?|_gid|_gat(?:_[\w-]+)?)$/.test(name)) continue;

    const expired = `${name}=; Max-Age=0; Path=/`;
    document.cookie = expired;
    for (let i = 0; i < labels.length - 1; i++) {
      document.cookie = `${expired}; Domain=${labels.slice(i).join(".")}`;
    }
  }
}

export default function AnalyticsConsent({ storageKey }: { storageKey: string }) {
  const active = useRef(false);
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  function handleConsent(choice: "accepted" | "rejected") {
    const wasActive = active.current;
    active.current = choice === "accepted";
    if (active.current) return;

    try {
      clearAnalyticsCookies();
    } catch {
      // Browser privacy settings may prevent cookie access.
    } finally {
      // Supplying a callback replaces the widget's reload for already-running tags.
      if (wasActive && gtmId) window.location.reload();
    }
  }

  return (
    <CookieConsent
      gtmId={gtmId}
      storageKey={storageKey}
      privacyPolicyUrl="/privacy#cookies"
      maxAgeDays={180}
      onConsentChange={handleConsent}
    />
  );
}
