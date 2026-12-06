import { Landmark } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { BcbReferenceResult } from "@/features/analise-contratos/bcb-reference";
import { formatMonthlyRate } from "@/features/analise-contratos/types";

export interface ContractBcbReferenceCardProps {
  readonly reference: BcbReferenceResult;
  readonly onApplyRate: (monthlyRatePct: number) => void;
}

export function ContractBcbReferenceCard({
  reference,
  onApplyRate,
}: ContractBcbReferenceCardProps): ReactElement {
  return (
    <section
      aria-label="Referência oficial BCB SGS 25471"
      className="min-w-0 space-y-2.5 rounded-lg border border-dashed bg-muted/30 p-3 text-xs"
    >
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-2 font-semibold text-foreground">
          <Landmark size={14} className="shrink-0 text-gold" />
          <span className="min-w-0 break-words">Referência oficial BCB · SGS 25471</span>
        </div>
        <Badge
          variant="outline"
          className={
            reference.status === "available"
              ? "w-fit border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "w-fit border-border bg-muted text-muted-foreground"
          }
        >
          {reference.status === "available"
            ? `Disponível · ${reference.competenceMonth}`
            : "Indisponível para esta modalidade/mês"}
        </Badge>
      </div>

      {reference.status === "available" ? (
        <div className="space-y-2">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            <div className="min-w-0 rounded-md bg-background/80 p-2">
              <span className="block text-[11px] text-muted-foreground">Série pública</span>
              <strong className="block break-words text-foreground">
                SGS {reference.seriesCode} · {reference.seriesLabel} ({reference.unit})
              </strong>
            </div>
            <div className="min-w-0 rounded-md bg-background/80 p-2">
              <span className="block text-[11px] text-muted-foreground">Competência</span>
              <strong className="block text-foreground tabular-nums">
                {reference.competenceMonth}
              </strong>
            </div>
            <div className="min-w-0 rounded-md bg-background/80 p-2">
              <span className="block text-[11px] text-muted-foreground">Taxa média BCB</span>
              <strong className="block text-gold tabular-nums" data-testid="bcb-reference-rate">
                {formatMonthlyRate(reference.monthlyRatePct)}
              </strong>
            </div>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="min-w-0 break-words text-[11px] text-muted-foreground">
              Fonte: {reference.source} · Atualizado em {reference.updatedAt}
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full sm:w-auto"
              onClick={() => {
                onApplyRate(reference.monthlyRatePct);
              }}
            >
              Aplicar taxa BCB no simulador
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-1 text-muted-foreground" data-testid="bcb-reference-unavailable">
          <p className="break-words font-medium text-foreground">
            Indisponível para esta modalidade/mês
          </p>
          <p className="break-words">{reference.reason}</p>
          <p className="break-words text-[11px]">
            Fonte: {reference.source}
            {reference.competenceMonth === null
              ? ""
              : ` · Competência verificada: ${reference.competenceMonth}`}
          </p>
        </div>
      )}

      <p className="break-words text-[11px] leading-relaxed text-muted-foreground">
        {reference.disclaimer}
      </p>
    </section>
  );
}
