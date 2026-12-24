import { TypographH1 } from "@/components/ui/advanced/typography";
import IntroMap from "./Intro/IntroMap";
import Ribbon from "./Intro/Ribbon";

export default function Intro() {
  return (
    <section className="artist-hero" aria-labelledby="artist-title">
      <div className="artist-wrap artist-hero__grid">
        <div className="artist-hero__copy tc-finder-intro">
          <p className="artist-eyebrow">Art · Craft · Made in the UK</p>
          <TypographH1 id="artist-title">
            Meet the artist
            <br />
            <em>behind the art.</em>
          </TypographH1>
          <p className="artist-hero__lede">
            Meet artists across England, Scotland, Wales and Northern Ireland. Visit their studios
            or find someone to work with.
          </p>
          <a className="artist-button" href="#artists">
            Explore art forms{" "}
            <span aria-hidden="true">↘</span>
          </a>
          <p className="artist-hero__note">Independent hands. Local stories. Room to make.</p>
        </div>
        <IntroMap />
      </div>
      <Ribbon />
    </section>
  );
}
