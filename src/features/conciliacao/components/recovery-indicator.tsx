import type { ReactElement } from "react";
import { Progress } from "@/components/ui/progress";
import {
  calculateAgreementBreakdown,
  formatRecoveryPercent,
} from "@/features/conciliacao/utils";

export interface RecoveryIndicatorProps {
  readonly claimedAmount: number;
  readonly currentOfferAmount: number;
  readonly showText?: boolean;
}

export function RecoveryIndicator({
  claimedAmount,
  currentOfferAmount,
  showText = true,
}: RecoveryIndicatorProps): ReactElement {
  const { recoveryPercent } = calculateAgreementBreakdown(claimedAmount, currentOfferAmount, 0);
  const clampedPercent = Math.min(100, Math.max(0, recoveryPercent));
  const label = formatRecoveryPercent(recoveryPercent);

  return (
    <div className="min-w-0 space-y-1">
      {showText && (
        <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
          <span className="text-muted-foreground">Recuperação</span>
          <span className="shrink-0 font-semibold text-foreground tabular-nums">{label}</span>
        </div>
      )}
      <Progress
        value={clampedPercent}
        aria-label={`Percentual de recuperação: ${label}`}
        className="h-1.5 w-full"
      />
    </div>
  );
}
