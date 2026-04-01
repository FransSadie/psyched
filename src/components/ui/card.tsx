import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("glass-card rounded-[28px] border shadow-[0_16px_42px_rgba(25,21,18,0.08)]", className)} {...props} />;
}
