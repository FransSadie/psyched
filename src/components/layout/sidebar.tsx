import Link from "next/link";
import { Brain, History, LayoutDashboard, NotebookPen, Settings } from "lucide-react";
import { APP_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/journal/new", label: "New Entry", icon: NotebookPen },
  { href: "/history", label: "History", icon: History },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar({ pathname }: Readonly<{ pathname: string }>) {
  return (
    <aside className="glass-card hidden w-[260px] flex-col rounded-[32px] border p-5 lg:flex">
      <Link href="/dashboard" className="flex items-center gap-3 px-2 py-3">
        <div className="rounded-2xl bg-[color:var(--inverse-surface)] p-2 text-[color:var(--inverse-text)]">
          <Brain className="size-5" />
        </div>
        <div>
          <p className="font-[family-name:var(--font-serif)] text-2xl">{APP_NAME}</p>
          <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">Performance coach</p>
        </div>
      </Link>

      <nav className="mt-6 space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition",
                active
                  ? "bg-[color:var(--nav-active-bg)] text-[color:var(--nav-active-text)] shadow-[0_10px_24px_rgba(0,0,0,0.16)] before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-1 before:rounded-full before:bg-[color:var(--nav-active-accent)]"
                  : "text-[color:var(--muted)] hover:bg-[color:var(--surface-soft)]",
              )}
            >
              <Icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
