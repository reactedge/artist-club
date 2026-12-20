import { readFileSync } from "node:fs";
import { join } from "node:path";
import Finder from "@/app/reactedge/widgets/SellerFinder";

const finderStyles = readFileSync(join(process.cwd(), "src/styles/directory/seller-finder-theme.css"), "utf8");

export default function SellerFinder() {
  return (
    <div className="tc-map">
      <Finder styles={finderStyles} />
    </div>
  );
}
