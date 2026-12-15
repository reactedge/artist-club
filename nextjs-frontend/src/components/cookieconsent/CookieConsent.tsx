"use client";

import { useSyncExternalStore } from "react";
import { GoogleTagManager } from "@next/third-parties/google";
import { createBrowserStorage } from "@/lib/browserStorage";
import "@/styles/components/CookieConsent.css";

const consentStorage = createBrowserStorage("analytics-consent", "rejected");

export default function CookieConsent() {
    const consent = useSyncExternalStore(
        consentStorage.subscribe,
        consentStorage.read,
        () => undefined,
    );
    if (consent === undefined) return null;

    if (consent === "accepted") {
        return <GoogleTagManager gtmId="GTM-NVXLL2XD" />;
    }

    if (consent === "rejected") return null;

    return (
        <aside
            className="cookie-consent"
            aria-labelledby="cookie-consent-title"
        >
            <h2 id="cookie-consent-title">
                Your privacy matters
            </h2>

            <p>
                We use optional analytics cookies to understand
                how visitors use our website and improve your
                experience.
            </p>

            <div className="cookie-consent-actions">
                <button
                    type="button"
                    className="cookie-consent-reject"
                    onClick={() => consentStorage.write("rejected")}
                >
                    Reject analytics
                </button>

                <button
                    type="button"
                    className="cookie-consent-accept"
                    onClick={() => consentStorage.write("accepted")}
                >
                    Accept analytics
                </button>
            </div>
        </aside>
    );
}