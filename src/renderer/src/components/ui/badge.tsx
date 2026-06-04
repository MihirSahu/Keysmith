import type { HTMLAttributes } from "react";
import { cn } from "../../lib/utils";

export function Badge({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "inline-flex h-8 items-center justify-center rounded-pill bg-raised px-4 text-xs font-semibold uppercase tracking-[0.04em] text-muted",
        className,
      )}
      {...props}
    />
  );
}
