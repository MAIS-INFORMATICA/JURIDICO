import { Link } from "@tanstack/react-router";
import { FolderOpen, MessageSquarePlus, Pencil } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { AgreementDetailInfo } from "@/features/conciliacao/components/agreement-detail-info";
import { AgreementInstallmentSimulator } from "@/features/conciliacao/components/agreement-installment-simulator";
import type { AgreementRecord } from "@/features/conciliacao/types";
import { formatConciliacaoCurrency } from "@/features/conciliacao/utils";

export interface AgreementDetailSheetProps {
  readonly agreement: AgreementRecord | undefined;
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onOpenProposal: (agreement: AgreementRecord) => void;
  readonly onEditAgreement: (agreement: AgreementRecord) => void;
  readonly onApplySimulation?:
    | ((agreementId: string, installmentsCount: number, attorneyFeesPercent: number) => void)
    | undefined;
}

export function AgreementDetailSheet({
  agreement,
  open,
  onOpenChange,
  onOpenProposal,
  onEditAgreement,
  onApplySimulation,
}: AgreementDetailSheetProps): ReactElement {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="overflow-y-auto sm:max-w-lg">
        {agreement !== undefined && (
          <>
            <SheetHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{agreement.status}</Badge>
                <Badge variant="outline">{agreement.area}</Badge>
                <Badge variant="outline">{agreement.modality}</Badge>
              </div>
              <SheetTitle className="mt-1">{agreement.clientName}</SheetTitle>
              <SheetDescription>
                {`${agreement.processNumber} · ${agreement.opposingParty}`}
              </SheetDescription>
            </SheetHeader>

            <div className="mt-5 space-y-5 text-sm">
              <AgreementDetailInfo agreement={agreement} />

              <AgreementInstallmentSimulator
                key={agreement.id}
                agreement={agreement}
                onApplySimulation={
                  onApplySimulation === undefined
                    ? undefined
                    : (installmentsCount, attorneyFeesPercent) => {
                        onApplySimulation(agreement.id, installmentsCount, attorneyFeesPercent);
                      }
                }
              />

              <div>
                <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  Histórico cronológico de propostas
                </h3>
                <ol className="mt-2.5 space-y-2.5">
                  {agreement.history.map((round) => (
                    <li
                      key={round.id}
                      className="rounded-lg border border-border bg-muted/25 p-3 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-foreground">{round.author}</span>
                        <span className="text-[11px] text-muted-foreground">{round.dateLabel}</span>
                      </div>
                      <div className="mt-1 flex items-center justify-between gap-2">
                        <span className="font-semibold text-primary">
                          {formatConciliacaoCurrency(round.amount)}
                        </span>
                        <Badge variant="outline" className="text-[10px]">
                          {round.resultingStatus}
                        </Badge>
                      </div>
                      <p className="mt-1 text-[11px] font-medium text-foreground">
                        {`Condição: ${round.installmentCondition}`}
                      </p>
                      <p className="mt-1 text-muted-foreground">{round.notes}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-border pt-4">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    onOpenProposal(agreement);
                  }}
                >
                  <MessageSquarePlus size={14} />
                  Registrar contraproposta
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    onEditAgreement(agreement);
                  }}
                >
                  <Pencil size={14} />
                  Editar negociação
                </Button>

                <Button asChild variant="outline" size="sm">
                  <Link to="/processos" search={{ processo: agreement.processNumber }}>
                    <FolderOpen size={14} />
                    Ver processo vinculado
                  </Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
