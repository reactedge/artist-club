import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function ContentCard({ children }: { children: ReactNode }) {
  return (
    <Card className="tc-content-card">
      <CardContent>{children}</CardContent>
    </Card>
  );
}
