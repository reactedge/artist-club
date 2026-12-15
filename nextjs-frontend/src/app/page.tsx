import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import SiteHeader from "@/app/directory/components/SiteHeader";
import SiteFooter from "@/app/directory/components/SiteFooter";
import "./directory/styles/directory.css";
import "./artist-home.css";

const artForms = [
  { name: "Painting", materials: "Oil · Acrylic · Watercolour · Gouache", href: "/art/painting" },
  { name: "Sculpture", materials: "Bronze · Wood · Stone · Metal" },
  { name: "Drawing", materials: "Pencil · Charcoal · Pastel · Ink" },
  { name: "Photography", materials: "Landscape · Portrait · Wildlife" },
  { name: "Ceramics", materials: "Pottery · Porcelain · Stoneware" },
  { name: "Textile art", materials: "Embroidery · Weaving · Tapestry" },
  { name: "Digital art", materials: "Illustration · Digital painting" },
  { name: "Printmaking", materials: "Engraving · Lithography · Linocut" },
  { name: "Glass art", materials: "Stained glass · Fused glass" },
  { name: "Mixed media", materials: "Collage · Assemblage" },
];

export const metadata = pageMetadata({
  path: "/",
  title: "Meet local artists in Poole and Dorset",
  description:
    "Discover the artists, makers and creative practices of Poole and Dorset, from painting and sculpture to ceramics, photography and more.",
});

export default function Home() {
  return (
    <div className="tc-home" id="top">
      <SiteHeader />
      <main className="artist-page">
        <section className="artist-hero" aria-labelledby="artist-title">
          <div className="artist-wrap artist-hero__grid">
            <div className="artist-hero__copy">
              <p className="artist-eyebrow">Poole · Dorset · Made here</p>
              <h1 id="artist-title">Meet the artist<br /><em>behind the art.</em></h1>
              <p className="artist-hero__lede">
                Find local artists, visit the places they work, and bring creative people together around your project.
              </p>
              <a className="artist-button" href="#artforms">
                Explore art forms <span aria-hidden="true">↘</span>
              </a>
              <p className="artist-hero__note">Independent hands. Local stories. Room to make.</p>
            </div>
            <figure className="artist-hero__map" id="artist-map">
              <div className="artist-hero__map-frame">
                <iframe
                  title="Interactive map of Poole and the Dorset coast"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-2.21%2C50.62%2C-1.72%2C50.87&layer=mapnik"
                  loading="eager"
                  referrerPolicy="no-referrer"
                  allowFullScreen
                />
              </div>
              <figcaption>
                <span>POOLE + THE DORSET COAST</span>
                <strong>The creative scene, close to home.</strong>
              </figcaption>
            </figure>
          </div>
          <div className="artist-ribbon" aria-hidden="true">
            <span>FIND &nbsp; / &nbsp; VISIT &nbsp; / &nbsp; MEET &nbsp; / &nbsp; MAKE &nbsp; / &nbsp; TEAM UP &nbsp; / &nbsp; FIND &nbsp; / &nbsp; VISIT &nbsp; / &nbsp; MEET &nbsp; / &nbsp; MAKE &nbsp; / &nbsp; TEAM UP</span>
          </div>
        </section>

        <section className="artist-forms artist-wrap" id="artforms" aria-labelledby="forms-title">
          <div className="artist-forms__intro">
            <p className="artist-eyebrow">Find your kind of art</p>
            <h2 id="forms-title">Every kind of<br /><em>maker belongs.</em></h2>
            <p>Ten ways in. A thousand ways to make them your own.</p>
          </div>
          <div className="artist-form-list">
            {artForms.map((form, index) => {
              const content = (
                <>
                  <span className="artist-form__number">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{form.name}</h3>
                    <p>{form.materials}</p>
                  </div>
                  {form.href && <span className="artist-form__mark" aria-hidden="true">↗</span>}
                </>
              );

              return form.href ? (
                <Link className="artist-form" href={form.href} key={form.name}>
                  {content}
                </Link>
              ) : (
                <article className="artist-form" key={form.name}>
                  {content}
                </article>
              );
            })}
          </div>
        </section>

        <section className="artist-local" id="local" aria-labelledby="local-title">
          <div className="artist-wrap artist-local__inner">
            <p className="artist-eyebrow">Artists, not products</p>
            <h2 id="local-title">Find your people.<br /><em>Make it together.</em></h2>
            <p>
              Discover who made the work and where they create. Visit local workshops, save
              artists you want to return to, and bring the right mix of skills together for a project.
            </p>
            <a href="#artforms" className="artist-local__link">Start with an art form <span aria-hidden="true">↗</span></a>
            <span className="artist-local__ornament" aria-hidden="true">A</span>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
