import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function EmptyState({
  title,
  description,
  ctaHref,
  ctaLabel,
}: Readonly<{
  title: string;
  description: string;
  ctaHref?: string;
  ctaLabel?: string;
}>) {
  return (
    <Card className="p-8 text-center">
      <p className="text-sm uppercase tracking-[0.24em] text-[color:var(--muted)]">No data yet</p>
      <h3 className="mt-3 font-[family-name:var(--font-serif)] text-3xl">{title}</h3>
      <p className="mx-auto mt-3 max-w-xl text-sm text-[color:var(--muted)]">{description}</p>
      {ctaHref && ctaLabel ? (
        <div className="mt-6">
          <Link href={ctaHref}>
            <Button>{ctaLabel}</Button>
          </Link>
        </div>
      ) : null}
    </Card>
  );
}
