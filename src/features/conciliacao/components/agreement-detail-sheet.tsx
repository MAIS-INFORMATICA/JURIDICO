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
      <SheetContent className="max-h-[100dvh] w-[calc(100vw-1rem)] overflow-y-auto p-4 sm:w-full sm:max-w-lg sm:p-6">
        {agreement !== undefined && (
          <>
            <SheetHeader className="pr-6 text-left">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{agreement.status}</Badge>
                <Badge variant="outline">{agreement.area}</Badge>
                <Badge variant="outline">{agreement.modality}</Badge>
              </div>
              <SheetTitle className="mt-1 break-words">{agreement.clientName}</SheetTitle>
              <SheetDescription className="break-words">
                {`${agreement.processNumber} · ${agreement.opposingParty}`}
              </SheetDescription>
            </SheetHeader>

            <div className="mt-5 min-w-0 space-y-5 text-sm">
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
                      className="min-w-0 rounded-lg border border-border bg-muted/25 p-3 text-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="min-w-0 break-words font-semibold text-foreground">
                          {round.author}
                        </span>
                        <span className="shrink-0 text-[11px] text-muted-foreground">
                          {round.dateLabel}
                        </span>
                      </div>
                      <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-primary tabular-nums">
                          {formatConciliacaoCurrency(round.amount)}
                        </span>
                        <Badge variant="outline" className="shrink-0 text-[10px]">
                          {round.resultingStatus}
                        </Badge>
                      </div>
                      <p className="mt-1 break-words text-[11px] font-medium text-foreground">
                        {`Condição: ${round.installmentCondition}`}
                      </p>
                      <p className="mt-1 break-words text-muted-foreground">{round.notes}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid grid-cols-1 gap-2 border-t border-border pt-4 sm:flex sm:flex-wrap sm:items-center">
                <Button
                  type="button"
                  size="sm"
                  className="w-full min-w-0 sm:w-auto"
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
                  className="w-full min-w-0 sm:w-auto"
                  onClick={() => {
                    onEditAgreement(agreement);
                  }}
                >
                  <Pencil size={14} />
                  Editar negociação
                </Button>

                <Button asChild variant="outline" size="sm" className="w-full min-w-0 sm:w-auto">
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
