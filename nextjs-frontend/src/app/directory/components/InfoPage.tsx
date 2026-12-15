import type { ReactNode } from "react";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import "@/styles/directory/directory.css";

type InfoPageProps = {
  children: ReactNode;
  banner?: ReactNode;
};

export default function InfoPage({ children, banner }: InfoPageProps) {
  return (
    <div className="tc-home" id="top">
      <SiteHeader />
      <main className="tc-info">
        <div className="tc-wrap tc-columns">{children}</div>
      </main>
      {banner}
      <SiteFooter />
    </div>
  );
}
