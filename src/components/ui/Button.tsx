import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

export function Button({
  className,
  variant = "primary",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" }) {
  return (
    <button
      className={cn(
        "rounded-full px-5 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-brand text-paper hover:bg-brand-dark",
        variant === "secondary" && "bg-ink text-paper hover:bg-ink-soft",
        variant === "ghost" && "border border-black/10 text-ink hover:bg-paper-muted",
        className
      )}
      {...props}
    />
  );
}

export function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-paper-muted px-2.5 py-1 text-xs font-medium text-ink-soft",
        className
      )}
    >
      {children}
    </span>
  );
}
