import { useState } from "react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { SimulatorRangeField } from "@/features/conciliacao/components/simulator-range-field";
import type { AgreementRecord } from "@/features/conciliacao/types";
import {
  formatConciliacaoCurrency,
  simulateAgreementInstallment,
} from "@/features/conciliacao/utils";

export interface AgreementInstallmentSimulatorProps {
  readonly agreement: AgreementRecord;
  readonly onApplySimulation?:
    | ((installmentsCount: number, attorneyFeesPercent: number) => void)
    | undefined;
}

export function AgreementInstallmentSimulator({
  agreement,
  onApplySimulation,
}: AgreementInstallmentSimulatorProps): ReactElement {
  const initialInstallments = Math.min(36, Math.max(1, agreement.installmentsCount));
  const initialFeesPercent = Math.min(35, Math.max(10, agreement.attorneyFeesPercent));
  const [installments, setInstallments] = useState(initialInstallments);
  const [feesPercent, setFeesPercent] = useState(initialFeesPercent);

  const simulation = simulateAgreementInstallment(
    agreement.currentOfferAmount,
    installments,
    feesPercent,
  );
  const hasChanges = installments !== initialInstallments || feesPercent !== initialFeesPercent;
  const metrics = [
    {
      label: "Valor da parcela mensal",
      value: formatConciliacaoCurrency(simulation.monthlyInstallmentAmount),
      highlight: true,
    },
    {
      label: "Honorários estimados",
      value: formatConciliacaoCurrency(simulation.attorneyFeesAmount),
      highlight: false,
    },
    {
      label: "Valor líquido estimado ao cliente",
      value: formatConciliacaoCurrency(simulation.clientNetAmount),
      highlight: false,
    },
  ];

  return (
    <section
      aria-label="Simulador de parcelamento e honorários"
      className="min-w-0 space-y-3 rounded-lg border border-border bg-muted/20 p-3 text-xs sm:p-3.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="min-w-0 font-semibold tracking-wide text-muted-foreground uppercase">
          Simulador de parcelamento e honorários
        </h3>
        <span className="shrink-0 text-[11px] text-muted-foreground">Rascunho em memória</span>
      </div>
      <p className="text-[11px] text-muted-foreground">
        Simulação e contraproposta operam como rascunho em memória e não gravam nem enviam ao banco/parte contrária.
      </p>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-3">
        <SimulatorRangeField
          id="sim-parcelas"
          label="Parcelas (1 a 36)"
          rangeAriaLabel="Controle deslizante de parcelas"
          inputAriaLabel="Simular parcelas (1 a 36)"
          min={1}
          max={36}
          value={simulation.installmentsCount}
          onChange={setInstallments}
        />
        <SimulatorRangeField
          id="sim-honorarios"
          label="% de honorários (10% a 35%)"
          rangeAriaLabel="Controle deslizante de honorários"
          inputAriaLabel="Simular percentual de honorários (10% a 35%)"
          min={10}
          max={35}
          value={simulation.attorneyFeesPercent}
          onChange={setFeesPercent}
        />
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="min-w-0 rounded-md border border-border bg-background p-2.5"
          >
            <span className="text-[11px] text-muted-foreground">{metric.label}</span>
            <p
              className={`mt-0.5 text-sm font-bold tabular-nums ${metric.highlight ? "text-primary" : "text-foreground"}`}
            >
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {hasChanges && (
        <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="w-full sm:w-auto"
            onClick={() => {
              setInstallments(initialInstallments);
              setFeesPercent(initialFeesPercent);
            }}
          >
            Restaurar
          </Button>
          {onApplySimulation !== undefined && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              className="w-full sm:w-auto"
              onClick={() => {
                onApplySimulation(simulation.installmentsCount, simulation.attorneyFeesPercent);
              }}
            >
              Aplicar na ficha
            </Button>
          )}
        </div>
      )}
    </section>
  );
}
