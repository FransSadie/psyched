import * as React from "react";
import { cn } from "@/lib/utils";

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={cn(
        "w-full rounded-2xl border bg-[color:var(--card-strong)] px-4 py-3.5 text-[15px] leading-6 outline-none transition focus:border-[color:var(--accent)] focus:bg-[color:var(--surface-elevated)]",
        props.className,
      )}
    />
  );
}
