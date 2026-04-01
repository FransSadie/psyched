import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { signOutAction } from "@/lib/actions/auth";

export function Topbar({
  email,
  currentView,
}: Readonly<{
  email?: string;
  currentView: string;
}>) {
  return (
    <div className="glass-card flex items-center justify-between rounded-[28px] border px-6 py-5">
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">Daily calibration</p>
        <div className="mt-2 flex items-center gap-3">
          <span className="rounded-full bg-[color:var(--inverse-surface)] px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-[color:var(--inverse-text)] shadow-[0_8px_18px_rgba(0,0,0,0.14)]">
            {currentView}
          </span>
          <span className="h-px w-10 bg-[color:var(--line)]" />
        </div>
        <h1 className="mt-3 font-[family-name:var(--font-serif)] text-[2rem] leading-[1.08]">Train clarity, not just expression.</h1>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold">{email ?? "Signed in"}</p>
          <p className="text-xs text-[color:var(--muted)]">Protected by local session auth</p>
        </div>
        <ThemeToggle />
        <form action={signOutAction}>
          <Button variant="secondary" type="submit">
            Sign out
          </Button>
        </form>
      </div>
    </div>
  );
}
