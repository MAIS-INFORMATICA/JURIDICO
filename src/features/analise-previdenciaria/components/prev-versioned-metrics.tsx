import type { ReactElement } from "react";
import { Progress } from "@/components/ui/progress";
import {
  calculateRatioPercent,
  formatDecimalPtBr,
} from "@/features/analise-previdenciaria/prev-points-calc";
import type { VersionedPointsEvaluation } from "@/features/analise-previdenciaria/prev-rules-versioned";

export interface PrevVersionedMetricsProps {
  readonly evaluation: VersionedPointsEvaluation;
}

interface CriterionItem {
  readonly key: string;
  readonly label: string;
  readonly valueText: string;
  readonly valueTestId: string;
  readonly progressLabel: string;
  readonly progressPct: number;
  readonly detailText: string;
}

export function PrevVersionedMetrics({ evaluation }: PrevVersionedMetricsProps): ReactElement {
  const decimals = evaluation.precisionMode === "dias_exatos" ? 2 : 1;
  const yearLabel = evaluation.referenceYear > 0 ? String(evaluation.referenceYear) : "—";

  const items: ReadonlyArray<CriterionItem> = [
    {
      key: "points",
      label: `Pontos (${yearLabel})`,
      valueText: `${formatDecimalPtBr(evaluation.currentPoints, decimals)} / ${evaluation.requiredPoints} pts`,
      valueTestId: "prev-versioned-points-value",
      progressLabel: "Pontuação na regra versionada",
      progressPct: calculateRatioPercent(evaluation.currentPoints, evaluation.requiredPoints),
      detailText: evaluation.pointsMet
        ? "Pontuação exigida atingida na competência."
        : `Faltam ${formatDecimalPtBr(evaluation.missingPoints, decimals)} pts na competência.`,
    },
    {
      key: "min-time",
      label: "Tempo mínimo de contribuição",
      valueText: `${formatDecimalPtBr(evaluation.contributionYearsAchieved, decimals)} / ${evaluation.minContributionYearsRequired} anos`,
      valueTestId: "prev-versioned-min-time-value",
      progressLabel: "Tempo mínimo de contribuição",
      progressPct: calculateRatioPercent(
        evaluation.contributionYearsAchieved,
        evaluation.minContributionYearsRequired,
      ),
      detailText: evaluation.minContributionMet
        ? "Tempo mínimo de contribuição cumprido."
        : `Faltam ${formatDecimalPtBr(evaluation.missingContributionYears, decimals)} anos para o mínimo.`,
    },
    {
      key: "carencia",
      label: "Carência mínima",
      valueText: `${evaluation.carenciaMonthsAchieved} / ${evaluation.minCarenciaMonthsRequired} meses`,
      valueTestId: "prev-versioned-carencia-value",
      progressLabel: "Carência mínima na regra versionada",
      progressPct: calculateRatioPercent(
        evaluation.carenciaMonthsAchieved,
        evaluation.minCarenciaMonthsRequired,
      ),
      detailText: evaluation.carenciaMet
        ? "Carência de 180 meses cumprida."
        : `Faltam ${evaluation.missingCarenciaMonths} meses para completar 180 contribuições.`,
    },
  ];

  return (
    <div className="space-y-2.5">
      {items.map((item) => (
        <div key={item.key} className="space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="min-w-0 font-medium text-foreground">{item.label}</span>
            <span className="font-semibold tabular-nums" data-testid={item.valueTestId}>
              {item.valueText}
            </span>
          </div>
          <Progress value={item.progressPct} aria-label={item.progressLabel} />
          <p className="break-words text-[11px] text-muted-foreground">{item.detailText}</p>
        </div>
      ))}
    </div>
  );
}
