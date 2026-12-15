import SellerFinder from "@/app/directory/components/SellerFinder";

export default function IntroMap() {
  return (
    <figure className="artist-hero__map" id="artist-map">
      <SellerFinder instance="artistfinder" />
      <figcaption>
        <span>POOLE + THE DORSET COAST</span>
        <strong>
          <a href="#artists">Browse matching artists ↓</a>
        </strong>
      </figcaption>
    </figure>
  );
}
