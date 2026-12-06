import { Calculator, RotateCcw } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { lookupBcbReference } from "@/features/analise-contratos/bcb-reference";
import { ContractBcbReferenceCard } from "@/features/analise-contratos/components/contract-bcb-reference-card";
import { calculateContractRevision } from "@/features/analise-contratos/contract-revision";
import { formatContractBrl } from "@/features/analise-contratos/types";
import type { ContractAnalysis } from "@/features/analise-contratos/types";

export interface ContractSimulatorProps {
  readonly analysis: ContractAnalysis;
  readonly simulatedRate: number;
  readonly onSimulatedRateChange: (nextRate: number) => void;
}

export function ContractSimulator({
  analysis,
  simulatedRate,
  onSimulatedRateChange,
}: ContractSimulatorProps): ReactElement {
  const revision = calculateContractRevision(analysis, simulatedRate);
  const bcbReference = lookupBcbReference({
    modality: analysis.modality,
    contractDate: analysis.contractDate,
  });
  const diffFormatted = `${revision.rateDifferencePp > 0 ? "+" : ""}${revision.rateDifferencePp.toFixed(2).replace(".", ",")} p.p.`;
  const sliderMax = Math.max(8, Math.ceil(analysis.appliedMonthlyRate + 1));

  return (
    <section
      aria-label="Simulador interativo de revisão contratual"
      className="space-y-3 rounded-lg border bg-card p-3.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2 text-xs font-semibold text-foreground">
          <Calculator size={14} className="shrink-0 text-gold" />
          <span className="min-w-0 break-words">Simulador interativo de revisão contratual</span>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="w-full sm:w-auto"
          onClick={() => {
            onSimulatedRateChange(analysis.referenceMonthlyRate);
          }}
        >
          <RotateCcw size={13} />
          Restaurar referência
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_140px] sm:items-end">
        <div className="min-w-0 space-y-2">
          <Label htmlFor="contract-sim-rate-input" className="text-xs">
            Taxa de referência mensal simulada (% a.m.)
          </Label>
          <input
            aria-label="Ajustar taxa de referência mensal simulada"
            type="range"
            min="0.5"
            max={sliderMax}
            step="0.05"
            value={Math.min(sliderMax, Math.max(0.5, simulatedRate))}
            className="h-2 w-full cursor-pointer accent-primary"
            onChange={(event) => {
              const parsed = Number(event.target.value);
              if (Number.isFinite(parsed)) {
                onSimulatedRateChange(Number(parsed.toFixed(2)));
              }
            }}
          />
        </div>
        <Input
          id="contract-sim-rate-input"
          aria-label="Taxa de referência mensal simulada (% a.m.)"
          type="number"
          step="0.05"
          min="0"
          max="25"
          value={simulatedRate}
          className="w-full min-w-0 tabular-nums"
          onChange={(event) => {
            const parsed = Number(event.target.value);
            onSimulatedRateChange(Number.isFinite(parsed) && parsed >= 0 ? parsed : 0);
          }}
        />
      </div>

      <div className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-3">
        <div className="min-w-0 rounded-md bg-muted/60 p-2.5">
          <span className="block text-[11px] text-muted-foreground">Diferença de juros</span>
          <strong
            className="block break-words text-gold tabular-nums"
            data-testid="contract-sim-rate-diff"
          >
            {diffFormatted}
          </strong>
        </div>
        <div className="min-w-0 rounded-md bg-muted/60 p-2.5">
          <span className="block text-[11px] text-muted-foreground">Economia mensal estimada</span>
          <strong
            className="block break-words text-foreground tabular-nums"
            data-testid="contract-sim-monthly-savings"
          >
            {formatContractBrl(revision.monthlySavingsBrl)}
          </strong>
        </div>
        <div className="min-w-0 rounded-md bg-muted/60 p-2.5">
          <span className="block text-[11px] text-muted-foreground">
            Economia total ({revision.remainingInstallments} parcelas restantes)
          </span>
          <strong
            className="block break-words text-emerald-700 tabular-nums dark:text-emerald-300"
            data-testid="contract-sim-total-savings"
          >
            {formatContractBrl(revision.totalRemainingSavingsBrl)}
          </strong>
        </div>
      </div>

      <ContractBcbReferenceCard reference={bcbReference} onApplyRate={onSimulatedRateChange} />
    </section>
  );
}
