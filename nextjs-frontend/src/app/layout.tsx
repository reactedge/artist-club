import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import AnalyticsConsent from "@/components/AnalyticsConsent";
import "@/styles/globals.css";
import "@reactedge/megamenu/styles.css";
import "@reactedge/categoryfaq/styles.css";
import "@reactedge/contactus/styles.css";
import "@reactedge/sellerlisting/styles.css";
import "@reactedge/cookie-consent/styles.css";
import "@/styles/components/CookieConsent.css";
import { siteName } from "@/lib/page-metadata";
import { getSiteUrl } from "@/lib/site-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: siteName,
  description: "Discover artists, makers and studios across the UK.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <div className="flex-1">{children}</div>
        <AnalyticsConsent
          storageKey={
            process.env.NEXT_PUBLIC_GTM_COOKIE?.trim() ||
            process.env.NEXDT_PUBLIC_GTM_COOKIE?.trim() ||
            "artist-club:analytics-consent"
          }
        />
      </body>
    </html>
  );
}
