import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="tc-wrap">
      <span>© Artist Club · United Kingdom</span>
      <span>
        Powered by{" "}
        <a href="https://www.reactedge.net/">ReactEdge</a>
      </span>
      <nav aria-label="Footer">
        <Link href="/contact">Contact</Link>
        <Link href="/privacy">Privacy policy</Link>
      </nav>
    </footer>
  );
}
