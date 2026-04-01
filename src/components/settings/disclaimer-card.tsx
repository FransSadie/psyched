import { Alert } from "@/components/ui/alert";
import { DISCLAIMER } from "@/lib/constants";

export function DisclaimerCard() {
  return (
    <Alert
      title="Important disclaimer"
      description={`${DISCLAIMER} If you may be in immediate danger or unable to stay safe, contact local emergency or crisis support right away.`}
      tone="warning"
    />
  );
}
