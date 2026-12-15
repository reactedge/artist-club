import SellerFinder from "@/app/directory/components/SellerFinder";
import "@/styles/components/brand-card.css";

export default function IntroMap() {
  return (
    <figure className="artist-hero__map brand-card" id="artist-map">
      <SellerFinder instance="artistfinder" />
      <figcaption className="brand-card__caption">
        <span>POOLE + THE DORSET COAST</span>
        <strong>
          <a href="#artists">Browse matching artists ↓</a>
        </strong>
      </figcaption>
    </figure>
  );
}
