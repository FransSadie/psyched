import * as React from "react";
import { cn } from "@/lib/utils";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "w-full rounded-2xl border bg-[color:var(--card-strong)] px-4 py-3.5 text-[15px] leading-6 outline-none transition placeholder:text-[color:var(--muted)] focus:border-[color:var(--accent)] focus:bg-[color:var(--surface-elevated)]",
        props.className,
      )}
    />
  );
}
