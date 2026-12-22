import { connection } from "next/server";
import { readMembers } from "./directory/data/readMembers";
import { pageMetadata } from "@/lib/page-metadata";
import DirectoryProvider from "@/app/directory/context/DirectoryProvider";
import SiteHeader from "@/app/directory/components/SiteHeader";
import SiteFooter from "@/app/directory/components/SiteFooter";
import ArtistListing from "./Home/ArtistListing";
import FooterBanner from "./Home/FooterBanner";
import Intro from "./Home/Intro";
import "@/styles/directory/directory.css";
import "@/styles/artist-home.css";

export const metadata = pageMetadata({
  path: "/",
  title: "Meet local artists in Poole and Dorset",
  description:
    "Discover the artists, makers and creative practices of Poole and Dorset, from painting and sculpture to ceramics, photography and more.",
});

export default async function Home() {
  await connection();
  const members = await readMembers();
  return (
    <div className="tc-home artist-home" id="top">
      <DirectoryProvider members={members}>
        <SiteHeader directory />
        <main className="artist-page">
          <Intro />
          <ArtistListing />
          <FooterBanner href="/contact" />
        </main>
      </DirectoryProvider>
      <SiteFooter />
    </div>
  );
}
