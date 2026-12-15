import { MapPin } from "lucide-react";
import SellerFinder from "./SellerFinder";

export default function Intro() {
  return (
    <section className="tc-hero" aria-labelledby="finder-title">
      <div className="tc-wrap tc-finder">
        <div className="tc-finder-intro">
          <p className="tc-location"><MapPin size={18} /> Poole, Dorset</p>
          <h1 id="finder-title">Find a local tradesperson<span>.</span></h1>
          <p>
            Enter a postcode to find nearby traders. Map pins show approximate
            postcode areas. Check coverage with each business.
          </p>
          <a href="#trades">Search by trade or service</a>
        </div>
        <SellerFinder instance="sellerfinder" />
      </div>
    </section>
  );
}
