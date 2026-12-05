import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RecoveryIndicator } from "@/features/conciliacao/components/recovery-indicator";
import type { AgreementRecord, ConciliacaoStatus } from "@/features/conciliacao/types";
import { formatConciliacaoCurrency } from "@/features/conciliacao/utils";

export interface AgreementMobileCardsProps {
  readonly agreements: ReadonlyArray<AgreementRecord>;
  readonly badgeMap: Record<
    ConciliacaoStatus,
    "default" | "secondary" | "outline" | "destructive"
  >;
  readonly onSelectAgreement: (agreement: AgreementRecord) => void;
  readonly onOpenProposal: (agreement: AgreementRecord) => void;
}

export function AgreementMobileCards({
  agreements,
  badgeMap,
  onSelectAgreement,
  onOpenProposal,
}: AgreementMobileCardsProps): ReactElement {
  return (
    <div className="grid min-w-0 grid-cols-1 gap-3 md:grid-cols-2 lg:hidden">
      {agreements.map((item) => (
        <article
          key={item.id}
          className="dashboard-card min-w-0 space-y-2.5 p-3.5 text-xs sm:p-4"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h2 className="break-words text-sm font-semibold text-foreground">
                {item.clientName}
              </h2>
              <p className="break-words text-muted-foreground">{item.opposingParty}</p>
            </div>
            <Badge variant={badgeMap[item.status]} className="shrink-0">
              {item.status}
            </Badge>
          </div>

          <div className="break-all font-mono text-[11px] text-muted-foreground">
            {item.processNumber}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2">
            <span className="min-w-0 break-words">{item.area}</span>
            <span className="shrink-0 text-sm font-semibold text-foreground tabular-nums">
              {formatConciliacaoCurrency(item.currentOfferAmount)}
            </span>
          </div>

          <RecoveryIndicator
            claimedAmount={item.claimedAmount}
            currentOfferAmount={item.currentOfferAmount}
          />

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="min-w-[108px] flex-1"
              onClick={() => {
                onSelectAgreement(item);
              }}
            >
              Detalhes
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="min-w-[108px] flex-1"
              onClick={() => {
                onOpenProposal(item);
              }}
            >
              Contraproposta
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}
