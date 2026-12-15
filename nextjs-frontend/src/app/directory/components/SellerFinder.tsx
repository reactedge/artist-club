import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ReactEdgeWidget } from "@reactedge/nextjs-adapter/components";
import SellerFinderTheme from "./SellerFinderTheme";

// ReactEdge needs CSS text to style the widget inside its shadow root.
const finderStyles = readFileSync(
  join(process.cwd(), "src/styles/directory/seller-finder-theme.css"),
  "utf8",
);

export default function SellerFinder({ instance }: { instance: "sellerfinder" | "artistfinder" }) {
  return (
    <SellerFinderTheme styles={finderStyles}>
      <ReactEdgeWidget widgetInstance={instance} />
    </SellerFinderTheme>
  );
}
