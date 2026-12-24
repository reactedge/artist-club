import { TypographH1 } from "@/components/ui/advanced/typography";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/page-metadata";
import SiteHeader from "@/app/directory/components/SiteHeader";
import SiteFooter from "@/app/directory/components/SiteFooter";
import "@/styles/directory/directory.css";
import "@/styles/artist-home.css";
import "@/styles/painting.css";

const mediums = [
  {
    id: "oil",
    name: "Oil",
    description: "Slow-drying layers give colour time to deepen, shift and gather texture.",
  },
  {
    id: "acrylic",
    name: "Acrylic",
    description: "Quick-drying, adaptable paint for crisp marks, bold layers and mixed techniques.",
  },
  {
    id: "watercolour",
    name: "Watercolour",
    description: "Transparent washes let light, water and paper become part of the image.",
  },
  {
    id: "gouache",
    name: "Gouache",
    description: "Opaque pigment and a soft matte surface make room for confident colour and shape.",
  },
];

export const metadata = pageMetadata({
  path: "/art/painting",
  title: "Painting across the UK",
  description:
    "Explore oil, acrylic, watercolour and gouache, and discover painters and their studios across the UK.",
});

export default function PaintingPage() {
  return (
    <div className="tc-home" id="top">
      <SiteHeader />
      <main className="artist-page painting-page">
        <nav className="painting-breadcrumbs artist-wrap" aria-label="Breadcrumb">
          <Link href="/">Artist Club</Link>
          <span aria-hidden="true">/</span>
          <Link href="/#artists">Art forms</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Painting</span>
        </nav>

        <section className="painting-hero" aria-labelledby="painting-title">
          <div className="artist-wrap painting-hero__grid">
            <div className="painting-hero__copy">
              <p className="artist-eyebrow">Art form 01 · UK painters</p>
              <TypographH1 id="painting-title">
                Painting<span>.</span>
              </TypographH1>
              <p>
                Follow colour from the first wash to the final layer. Explore the mediums, then meet
                the painters who use them in studios across the UK.
              </p>
              <a className="artist-button" href="#mediums">
                Explore the mediums <ArrowDownRight size={18} aria-hidden="true" />
              </a>
              <p className="painting-hero__note">Oil · Acrylic · Watercolour · Gouache</p>
            </div>
            <figure className="painting-hero__image">
              <Image
                src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1400&q=85"
                alt="A richly coloured floral painting in a gallery"
                fill
                priority
                sizes="(max-width: 740px) 86vw, (max-width: 1320px) 46vw, 600px"
              />
              <figcaption>
                <span>PAINTING, IN MANY VOICES</span>
                <strong>One medium. A thousand ways to see.</strong>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="painting-mediums artist-wrap" id="mediums" aria-labelledby="mediums-title">
          <div className="painting-mediums__intro">
            <p className="artist-eyebrow">Find your starting point</p>
            <h2 id="mediums-title">What does paint<br /><em>make possible?</em></h2>
            <p>Open a medium to get a feel for its character and the ways it can be worked.</p>
          </div>
          <div className="painting-medium-list">
            {mediums.map((medium, index) => (
              <details className="painting-medium" id={medium.id} key={medium.id} open={index === 0}>
                <summary>
                  <span className="painting-medium__number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="painting-medium__name">{medium.name}</span>
                  <span className="painting-medium__toggle" aria-hidden="true">+</span>
                </summary>
                <p>{medium.description}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="painting-people" aria-labelledby="painting-people-title">
          <div className="artist-wrap painting-people__grid">
            <div>
              <p className="artist-eyebrow">The painter comes first</p>
              <h2 id="painting-people-title">Meet the person<br /><em>behind the painting.</em></h2>
              <p>
                Discover a painter’s practice, visit their public workshop, save the artists you
                want to return to, or bring painters and other makers together around a project.
              </p>
              <Link className="painting-map-link" href="/#artist-map">
                Explore the UK artist map <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <aside className="painting-people__note">
              <span>UK PAINTERS</span>
              <p>As painters join, you’ll find their profiles and workshop locations here.</p>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}