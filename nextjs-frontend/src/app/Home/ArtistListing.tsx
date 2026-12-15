import { ReactEdgeWidget } from "@reactedge/nextjs-adapter/components";
import DirectoryResults from "@/app/directory/components/DirectoryResults";

export default function ArtistListing() {
  return (
    <section className="artist-wrap artist-results" id="artists" tabIndex={-1} aria-labelledby="forms-title">
      <header className="artist-results__intro">
        <p className="artist-eyebrow">Find your kind of art</p>
        <h2 id="forms-title">
          Every kind of
          <br />
          <em>maker belongs.</em>
        </h2>
        <p>Ten ways in. A thousand ways to make them your own.</p>
      </header>
      <DirectoryResults>
        <ReactEdgeWidget widgetInstance="artistlisting" />
      </DirectoryResults>
    </section>
  );
}
