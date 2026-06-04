import type { HTMLAttributes } from "react";
import { cn } from "../../lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <section
      className={cn("rounded-card bg-elevated p-8 text-white shadow-panel", className)}
      {...props}
    />
  );
}
