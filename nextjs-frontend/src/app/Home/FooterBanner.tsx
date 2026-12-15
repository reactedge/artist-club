import Link from "next/link";

export default function FooterBanner({ href = "/#artists" }: { href?: string }) {
  return (
    <section className="artist-local" id="local" aria-labelledby="local-title">
      <div className="artist-wrap artist-local__inner">
        <p className="artist-eyebrow">Artists, not products</p>
        <h2 id="local-title">
          Find your people.
          <br />
          <em>Make it together.</em>
        </h2>
        <p>
          Discover who made the work and where they create. Visit local workshops, save
          artists you want to return to, and bring the right mix of skills together for a project.
        </p>
        <Link href={href} className="artist-local__link">
          Start with an art form{" "}
          <span aria-hidden="true">↗</span>
        </Link>
        <span className="artist-local__ornament" aria-hidden="true">A</span>
      </div>
    </section>
  );
}
