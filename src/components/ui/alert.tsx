import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function Alert({
  title,
  description,
  tone = "default",
}: Readonly<{
  title: string;
  description: string;
  tone?: "default" | "danger" | "warning";
}>) {
  return (
    <div
      className={cn(
        "rounded-[24px] border px-5 py-4.5",
        tone === "default" && "bg-[color:var(--surface-soft)]",
        tone === "warning" && "bg-[color:var(--warning-soft)]",
        tone === "danger" && "bg-[color:var(--danger-soft)]",
      )}
    >
      <div className="flex gap-3">
        <AlertCircle className="mt-0.5 size-4 shrink-0" />
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="mt-1.5 text-sm text-[color:var(--muted)]">{description}</p>
        </div>
      </div>
    </div>
  );
}
