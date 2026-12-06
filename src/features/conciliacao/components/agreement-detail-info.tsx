import { Link } from "@tanstack/react-router";
import { AlertTriangle, FolderOpen } from "lucide-react";
import type { ReactElement } from "react";
import { RecoveryIndicator } from "@/features/conciliacao/components/recovery-indicator";
import type { AgreementRecord } from "@/features/conciliacao/types";
import {
  calculateAgreementBreakdown,
  formatConciliacaoCurrency,
  formatRecoveryPercent,
} from "@/features/conciliacao/utils";
import { INITIAL_PROCESSES, filterProcessesByOffice, findProcessByKey } from "@/features/processos/fixtures";

export interface AgreementDetailInfoProps {
  readonly agreement: AgreementRecord;
}

export function AgreementDetailInfo({ agreement }: AgreementDetailInfoProps): ReactElement {
  const officeProcesses = filterProcessesByOffice(INITIAL_PROCESSES, agreement.officeId);
  const linkedProcess =
    agreement.processId !== undefined && agreement.processId.length > 0
      ? officeProcesses.find((item) => item.id === agreement.processId)
      : findProcessByKey(officeProcesses, agreement.processNumber);
  const breakdown = calculateAgreementBreakdown(
    agreement.claimedAmount,
    agreement.currentOfferAmount,
    agreement.attorneyFeesPercent,
  );

  return (
    <div className="min-w-0 space-y-4 text-xs">
      <div className="grid grid-cols-1 gap-3 rounded-lg border border-primary/25 bg-primary/5 p-3 sm:grid-cols-3 sm:gap-2.5">
        <div className="min-w-0">
          <span className="text-muted-foreground">% de recuperação</span>
          <p className="mt-0.5 text-sm font-bold text-primary tabular-nums">
            {formatRecoveryPercent(breakdown.recoveryPercent)}
          </p>
          <div className="mt-1.5">
            <RecoveryIndicator
              claimedAmount={agreement.claimedAmount}
              currentOfferAmount={agreement.currentOfferAmount}
              showText={false}
            />
          </div>
        </div>
        <div className="min-w-0">
          <span className="text-muted-foreground">Líquido ao cliente</span>
          <p className="mt-0.5 text-sm font-bold text-foreground tabular-nums">
            {formatConciliacaoCurrency(breakdown.clientNetAmount)}
          </p>
        </div>
        <div className="min-w-0">
          <span className="text-muted-foreground">
            {`Honorários (${agreement.attorneyFeesPercent}%)`}
          </span>
          <p className="mt-0.5 text-sm font-semibold text-foreground tabular-nums">
            {formatConciliacaoCurrency(breakdown.attorneyFeesAmount)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-lg border border-border p-3 sm:grid-cols-2 sm:p-3.5">
        <div className="min-w-0">
          <span className="text-muted-foreground">Valor pretendido</span>
          <p className="mt-0.5 font-medium text-foreground tabular-nums">
            {formatConciliacaoCurrency(agreement.claimedAmount)}
          </p>
        </div>
        <div className="min-w-0">
          <span className="text-muted-foreground">Oferta atual</span>
          <p className="mt-0.5 font-semibold text-foreground tabular-nums">
            {formatConciliacaoCurrency(agreement.currentOfferAmount)}
          </p>
        </div>
        <div className="min-w-0">
          <span className="text-muted-foreground">Modalidade</span>
          <p className="mt-0.5 break-words font-medium text-foreground">{agreement.modality}</p>
        </div>
        <div className="min-w-0">
          <span className="text-muted-foreground">Parcelamento</span>
          <p className="mt-0.5 font-medium text-foreground">
            {agreement.installmentsCount <= 1
              ? "Parcela única"
              : `${agreement.installmentsCount}x mensais`}
          </p>
        </div>
        <div className="min-w-0">
          <span className="text-muted-foreground">Previsão de pagamento</span>
          <p className="mt-0.5 break-words font-medium text-foreground">
            {agreement.paymentDueDate}
          </p>
        </div>
        <div className="min-w-0">
          <span className="text-muted-foreground">Responsável</span>
          <p className="mt-0.5 break-words font-medium text-foreground">{agreement.responsible}</p>
        </div>
        <div className="min-w-0 sm:col-span-2">
          <span className="text-muted-foreground">Mediador / Câmara CEJUSC</span>
          <p className="mt-0.5 break-words font-medium text-foreground">
            {agreement.mediatorOrChamber}
          </p>
        </div>
        <div className="min-w-0">
          <span className="text-muted-foreground">Local / Sala fictícia</span>
          <p className="mt-0.5 break-words font-medium text-foreground">
            {agreement.locationOrRoom}
          </p>
        </div>
        <div className="min-w-0">
          <span className="text-muted-foreground">Agenda / Situação</span>
          <p className="mt-0.5 break-words font-medium text-foreground">
            {agreement.nextHearingLabel}
          </p>
        </div>
        <div className="min-w-0 border-t border-border pt-2 sm:col-span-2">
          <span className="text-muted-foreground">Resumo das condições</span>
          <p className="mt-0.5 break-words text-foreground">{agreement.agreementSummary}</p>
        </div>
        <div className="min-w-0 border-t border-border pt-2 sm:col-span-2">
          <span className="text-muted-foreground">Vínculo com processo do escritório</span>
          {linkedProcess === undefined ? (
            <p
              role="alert"
              className="mt-1 flex items-center gap-1.5 break-words font-medium text-amber-700 dark:text-amber-400"
            >
              <AlertTriangle size={13} className="shrink-0" />
              Vínculo ausente no escritório ativo — selecione ou confira o processo manualmente.
            </p>
          ) : (
            <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
              <span className="min-w-0 break-words font-medium text-foreground">
                {`${linkedProcess.cnjNumber} · ${linkedProcess.subject}`}
              </span>
              <Link
                to="/processos"
                search={{ processo: linkedProcess.id }}
                className="inline-flex shrink-0 items-center gap-1 font-semibold text-primary hover:underline"
              >
                <FolderOpen size={13} />
                {`Abrir ficha (${linkedProcess.id})`}
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
