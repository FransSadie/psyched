import * as React from "react";
import { cn } from "@/lib/utils";

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={cn(
        "min-h-[220px] w-full rounded-[24px] border bg-[color:var(--card-strong)] px-5 py-4.5 text-[15px] leading-7 outline-none transition placeholder:text-[color:var(--muted)] focus:border-[color:var(--accent)] focus:bg-[color:var(--surface-elevated)]",
        props.className,
      )}
    />
  );
}
