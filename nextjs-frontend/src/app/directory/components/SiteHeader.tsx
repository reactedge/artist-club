"use client";

import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="tc-wrap">
      <Link href="/#top" className="tc-brand">
        Artist<span>Club</span>
      </Link>
      <nav>
        <Link href="/#artforms">Art forms</Link>
        <Link href="/#local">Our scene</Link>
      </nav>
    </header>
  );
}
