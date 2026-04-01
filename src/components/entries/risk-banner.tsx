import type { RiskFlags } from "@/lib/types";
import { Alert } from "@/components/ui/alert";

export function RiskBanner({ flags, safetyOverride }: Readonly<{ flags: RiskFlags; safetyOverride: boolean }>) {
  const activeFlags = Object.entries(flags)
    .filter(([, active]) => active)
    .map(([label]) => label.replaceAll("_", " "));

  if (!activeFlags.length && !safetyOverride) return null;

  return (
    <Alert
      title={safetyOverride ? "Safety mode applied" : "Sensitive content detected"}
      description={
        safetyOverride
          ? "The response was shifted into a safer, more supportive style because the entry may indicate meaningful distress or risk."
          : `Signals noted: ${activeFlags.join(", ")}.`
      }
      tone="warning"
    />
  );
}
