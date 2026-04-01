import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex cursor-pointer items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition duration-150 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none",
        variant === "primary" &&
          "bg-[color:var(--inverse-surface)] text-[color:var(--inverse-text)] hover:opacity-92",
        variant === "secondary" &&
          "border border-[color:var(--line)] bg-[color:var(--accent-soft)] text-[color:var(--foreground)] hover:bg-[color:var(--surface-hover)]",
        variant === "ghost" && "bg-transparent text-[color:var(--muted)] hover:bg-[color:var(--surface-soft)] hover:text-[color:var(--foreground)]",
        variant === "danger" && "bg-[color:var(--danger)] text-white hover:opacity-90",
        className,
      )}
      {...props}
    />
  );
}
