"use client";

import { WidgetStyleContext } from "@reactedge/nextjs-adapter/client";
import type { ReactNode } from "react";

export default function SellerFinderTheme({ children, styles }: { children: ReactNode; styles: string }) {
  return (
    <div className="tc-map">
      <WidgetStyleContext.Provider value={() => styles}>
        {children}
      </WidgetStyleContext.Provider>
    </div>
  );
}
