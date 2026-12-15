import type { ReactNode } from "react";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import "../styles/directory.css";

export default function InfoPage({ children }: { children: ReactNode }) {
  return (
    <div className="tc-home" id="top">
      <link rel="icon" sizes="any" type="image/svg+xml" href="/trader.svg" />
      <SiteHeader />
      <main className="tc-info">
        <div className="tc-wrap tc-columns">{children}</div>
      </main>
      <SiteFooter />
    </div>
  );
}
