import { Percent } from "lucide-react";
import type { ReactElement } from "react";
import { formatContractBrl, formatMonthlyRate } from "@/features/analise-contratos/types";
import type { ContractAnalysis } from "@/features/analise-contratos/types";

export interface ContractDetailSummaryProps {
  readonly analysis: ContractAnalysis;
}

export function ContractDetailSummary({ analysis }: ContractDetailSummaryProps): ReactElement {
  return (
    <div className="space-y-4">
      <div className="rounded-lg border bg-muted/40 p-3.5 text-xs">
        <p className="font-medium text-foreground">Resumo contratual fictício</p>
        <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
          <div className="min-w-0">
            <span className="text-muted-foreground">Valor financiado</span>
            <p className="font-semibold text-foreground tabular-nums">
              {formatContractBrl(analysis.financedAmountBrl)}
            </p>
          </div>
          <div className="min-w-0">
            <span className="text-muted-foreground">Potencial revisional</span>
            <p className="font-semibold text-gold tabular-nums">
              {formatContractBrl(analysis.revisionPotentialBrl)}
            </p>
          </div>
          <div className="min-w-0">
            <span className="text-muted-foreground">Parcelas pagas</span>
            <p className="font-semibold text-foreground tabular-nums">
              {analysis.installmentsPaid} de {analysis.installmentsTotal}
            </p>
          </div>
          <div className="min-w-0">
            <span className="text-muted-foreground">Valor da parcela</span>
            <p className="font-semibold text-foreground tabular-nums">
              {formatContractBrl(analysis.installmentValueBrl)}
            </p>
          </div>
          <div className="min-w-0">
            <span className="text-muted-foreground">Data da contratação</span>
            <p className="font-semibold text-foreground tabular-nums">{analysis.contractDate}</p>
          </div>
          <div className="min-w-0">
            <span className="text-muted-foreground">Advogado responsável</span>
            <p className="break-words font-semibold text-foreground">{analysis.responsible}</p>
          </div>
          <div className="min-w-0">
            <span className="text-muted-foreground">Data da simulação</span>
            <p className="font-semibold text-foreground tabular-nums">{analysis.analyzedAt}</p>
          </div>
        </div>
        <p className="mt-3 break-words text-muted-foreground">{analysis.note}</p>
      </div>

      <div className="rounded-lg border p-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
          <Percent size={14} className="shrink-0" />
          <span className="min-w-0 break-words">
            Comparativo taxa aplicada vs. referência fictícia
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-center text-xs sm:grid-cols-4">
          <div className="min-w-0 rounded-md bg-muted/60 p-2">
            <span className="block text-[11px] text-muted-foreground">Aplicada</span>
            <strong className="text-destructive tabular-nums">
              {formatMonthlyRate(analysis.appliedMonthlyRate)}
            </strong>
          </div>
          <div className="min-w-0 rounded-md bg-muted/60 p-2">
            <span className="block text-[11px] text-muted-foreground">Referência</span>
            <strong className="text-foreground tabular-nums">
              {formatMonthlyRate(analysis.referenceMonthlyRate)}
            </strong>
          </div>
          <div className="min-w-0 rounded-md bg-muted/60 p-2">
            <span className="block text-[11px] text-muted-foreground">CET mensal</span>
            <strong className="text-foreground tabular-nums">
              {formatMonthlyRate(analysis.cetMonthlyRate)}
            </strong>
          </div>
          <div className="min-w-0 rounded-md bg-muted/60 p-2">
            <span className="block text-[11px] text-muted-foreground">Diferença</span>
            <strong className="text-gold tabular-nums">
              +
              {(analysis.appliedMonthlyRate - analysis.referenceMonthlyRate)
                .toFixed(2)
                .replace(".", ",")}{" "}
              p.p.
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}
