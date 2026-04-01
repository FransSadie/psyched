import { Card } from "@/components/ui/card";

export function StatsStrip({
  items,
}: Readonly<{
  items: Array<{ label: string; value: number | null }>;
}>) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <Card key={item.label} className="p-5">
          <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">{item.label}</p>
          <p className="mt-3 font-[family-name:var(--font-serif)] text-4xl">{item.value ?? "--"}</p>
          <p className="mt-1 text-xs text-[color:var(--muted)]">Average from recent entries</p>
        </Card>
      ))}
    </div>
  );
}
