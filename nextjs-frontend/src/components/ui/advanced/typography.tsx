import type { ComponentProps } from "react";
import { cn } from "cn";
import "@/styles/components/typography.css";

export function TypographH1({ className, ...props }: ComponentProps<"h1">) {
  return (
    <h1
      data-slot="typograph-h1"
      className={cn("typograph-h1", className)}
      {...props}
    />
  );
}
