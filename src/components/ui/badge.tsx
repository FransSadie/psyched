import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: Readonly<{
  children: React.ReactNode;
  className?: string;
}>) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--muted)] transition duration-150 ease-out",
        className,
      )}
    >
      {children}
    </span>
  );
}
