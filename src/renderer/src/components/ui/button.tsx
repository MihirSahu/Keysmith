import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
}

export function Button({ className, variant = "secondary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex h-11 items-center justify-center rounded-pill px-5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-gold text-ink hover:bg-[#E0B04B]",
        variant === "secondary" && "bg-raised text-white hover:bg-[#2A2D34]",
        variant === "danger" && "bg-raised text-danger hover:bg-[#2A2D34]",
        variant === "ghost" && "bg-transparent text-white hover:bg-raised",
        className,
      )}
      {...props}
    />
  );
}
