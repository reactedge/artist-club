import { Hammer, House, MapPin, PaintRoller, Trees, Wrench, Zap } from "lucide-react";
import manifest from "../../../../../reactedge/artist-club/manifests/sellerfinder.json";

const icons: Record<string, typeof Wrench> = {
  Plumbers: Wrench,
  Electricians: Zap,
  Carpenters: Hammer,
  Roofers: House,
  Decorators: PaintRoller,
  Landscapers: Trees,
};

const keywords: Record<string, string> = {
  Decorators: "painter",
  Landscapers: "landscaping gardener",
};

export const demoSellers = manifest.contract.data.sellers;

export const listings = demoSellers.map((seller) => ({
  trade: seller.category,
  icon: icons[seller.category] ?? MapPin,
  name: seller.name,
  services: seller.description,
  url: seller.website,
  keywords: keywords[seller.category],
}));
