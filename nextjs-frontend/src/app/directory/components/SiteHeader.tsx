"use client";

import Link from "next/link";
import SavedButton from "./SiteHeader/SavedButton";

export default function SiteHeader({ directory = false }: { directory?: boolean }) {
  return (
    <header className="tc-wrap">
      <Link href="/#top" className="tc-brand">
        Artist<span>Club</span>
      </Link>
      <nav>
        {directory ? <a href="#artists">Art forms</a> : <Link href="/#artists">Art forms</Link>}
        {directory ? <a href="#local">Our scene</a> : <Link href="/#local">Our scene</Link>}
        {directory ? <SavedButton /> : <Link className="tc-back" href="/#saved">Saved</Link>}
      </nav>
    </header>
  );
}
