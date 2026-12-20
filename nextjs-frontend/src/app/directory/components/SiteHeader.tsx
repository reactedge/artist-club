import MegaMenu from "@/app/reactedge/widgets/MegaMenu";
import Link from "next/link";
import SavedButton from "./SiteHeader/SavedButton";

export default function SiteHeader({ directory = false }: { directory?: boolean }) {
  return (
    <header className="tc-wrap">
      <Link href="/#top" className="tc-brand">
        Artist<span>Club</span>
      </Link>
      <nav aria-label="Main">
        <MegaMenu />
        {directory ? <SavedButton /> : <Link className="tc-back" href="/#saved">Saved</Link>}
      </nav>
    </header>
  );
}
