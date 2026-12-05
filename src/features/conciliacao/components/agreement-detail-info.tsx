import type { ReactElement } from "react";
import { RecoveryIndicator } from "@/features/conciliacao/components/recovery-indicator";
import type { AgreementRecord } from "@/features/conciliacao/types";
import {
  calculateAgreementBreakdown,
  formatConciliacaoCurrency,
  formatRecoveryPercent,
} from "@/features/conciliacao/utils";

export interface AgreementDetailInfoProps {
  readonly agreement: AgreementRecord;
}

export function AgreementDetailInfo({ agreement }: AgreementDetailInfoProps): ReactElement {
  const breakdown = calculateAgreementBreakdown(
    agreement.claimedAmount,
    agreement.currentOfferAmount,
    agreement.attorneyFeesPercent,
  );

  return (
    <div className="space-y-4 text-xs">
      <div className="grid grid-cols-3 gap-2.5 rounded-lg border border-primary/25 bg-primary/5 p-3">
        <div>
          <span className="text-muted-foreground">% de recuperação</span>
          <p className="mt-0.5 text-sm font-bold text-primary">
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
        <div>
          <span className="text-muted-foreground">Líquido ao cliente</span>
          <p className="mt-0.5 text-sm font-bold text-foreground">
            {formatConciliacaoCurrency(breakdown.clientNetAmount)}
          </p>
        </div>
        <div>
          <span className="text-muted-foreground">
            {`Honorários (${agreement.attorneyFeesPercent}%)`}
          </span>
          <p className="mt-0.5 text-sm font-semibold text-foreground">
            {formatConciliacaoCurrency(breakdown.attorneyFeesAmount)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 rounded-lg border border-border p-3.5">
        <div>
          <span className="text-muted-foreground">Valor pretendido</span>
          <p className="mt-0.5 font-medium text-foreground">
            {formatConciliacaoCurrency(agreement.claimedAmount)}
          </p>
        </div>
        <div>
          <span className="text-muted-foreground">Oferta atual</span>
          <p className="mt-0.5 font-semibold text-foreground">
            {formatConciliacaoCurrency(agreement.currentOfferAmount)}
          </p>
        </div>
        <div>
          <span className="text-muted-foreground">Modalidade</span>
          <p className="mt-0.5 font-medium text-foreground">{agreement.modality}</p>
        </div>
        <div>
          <span className="text-muted-foreground">Parcelamento</span>
          <p className="mt-0.5 font-medium text-foreground">
            {agreement.installmentsCount <= 1
              ? "Parcela única"
              : `${agreement.installmentsCount}x mensais`}
          </p>
        </div>
        <div>
          <span className="text-muted-foreground">Previsão de pagamento</span>
          <p className="mt-0.5 font-medium text-foreground">{agreement.paymentDueDate}</p>
        </div>
        <div>
          <span className="text-muted-foreground">Responsável</span>
          <p className="mt-0.5 font-medium text-foreground">{agreement.responsible}</p>
        </div>
        <div className="col-span-2">
          <span className="text-muted-foreground">Mediador / Câmara CEJUSC</span>
          <p className="mt-0.5 font-medium text-foreground">{agreement.mediatorOrChamber}</p>
        </div>
        <div>
          <span className="text-muted-foreground">Local / Sala fictícia</span>
          <p className="mt-0.5 font-medium text-foreground">{agreement.locationOrRoom}</p>
        </div>
        <div>
          <span className="text-muted-foreground">Agenda / Situação</span>
          <p className="mt-0.5 font-medium text-foreground">{agreement.nextHearingLabel}</p>
        </div>
        <div className="col-span-2 border-t border-border pt-2">
          <span className="text-muted-foreground">Resumo das condições</span>
          <p className="mt-0.5 text-foreground">{agreement.agreementSummary}</p>
        </div>
      </div>
    </div>
  );
}
