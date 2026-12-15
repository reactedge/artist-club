import type { ReactNode } from "react";
import FooterBanner from "@/app/Home/FooterBanner";
import InfoPage from "@/app/directory/components/InfoPage";
import "@/styles/artist-home.css";

export default function HelpLayout({ children }: { children: ReactNode }) {
  return <InfoPage banner={<FooterBanner />}>{children}</InfoPage>;
}
