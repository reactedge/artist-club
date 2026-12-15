import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ReactEdgeProvider } from "@reactedge/nextjs-adapter/integrations";
import "@/styles/globals.css";
import { siteName } from "@/lib/page-metadata";
import CookieConsent from "@/components/cookieconsent/CookieConsent";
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
  description: "Discover local artists, makers and creative practices in Poole and Dorset.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="flex-1">
          <ReactEdgeProvider>{children}</ReactEdgeProvider>
        </div>
        <CookieConsent />
      </body>
    </html>
  );
}
