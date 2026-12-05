import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
<<<<<<< HEAD
import { RecoveryIndicator } from "@/features/conciliacao/components/recovery-indicator";
=======
>>>>>>> feat/estrutura-e-telas-front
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
    <div className="grid grid-cols-1 gap-3 md:hidden">
      {agreements.map((item) => (
        <article key={item.id} className="dashboard-card space-y-2.5 p-4 text-xs">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-foreground">{item.clientName}</h2>
              <p className="text-muted-foreground">{item.opposingParty}</p>
            </div>
            <Badge variant={badgeMap[item.status]}>{item.status}</Badge>
          </div>

          <div className="font-mono text-[11px] text-muted-foreground">{item.processNumber}</div>

          <div className="flex items-center justify-between border-t border-border pt-2">
            <span>{item.area}</span>
            <span className="text-sm font-semibold text-foreground">
              {formatConciliacaoCurrency(item.currentOfferAmount)}
            </span>
          </div>

<<<<<<< HEAD
          <RecoveryIndicator
            claimedAmount={item.claimedAmount}
            currentOfferAmount={item.currentOfferAmount}
          />

=======
>>>>>>> feat/estrutura-e-telas-front
          <div className="flex items-center gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="flex-1"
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
              className="flex-1"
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
