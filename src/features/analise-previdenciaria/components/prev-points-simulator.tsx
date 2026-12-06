import { Gauge } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { PrevVersionedRuleCard } from "@/features/analise-previdenciaria/components/prev-versioned-rule-card";
import { calculatePrevPointsSimulation } from "@/features/analise-previdenciaria/prev-points-calc";
import type { PrevAnalysis } from "@/features/analise-previdenciaria/types";

export interface PrevPointsSimulatorProps {
  readonly analysis: PrevAnalysis;
  readonly targetPoints: number;
  readonly onTargetPointsChange: (nextTarget: number) => void;
}

const REFERENCE_PRESETS: ReadonlyArray<{ readonly label: string; readonly points: number }> = [
  { label: "92 pts (Fem.)", points: 92 },
  { label: "102 pts (Masc.)", points: 102 },
  { label: "86 pts (Esp.)", points: 86 },
];

export function PrevPointsSimulator({
  analysis,
  targetPoints,
  onTargetPointsChange,
}: PrevPointsSimulatorProps): ReactElement {
  const sim = calculatePrevPointsSimulation(analysis, targetPoints);
  const currentPtsText = sim.currentPoints.toFixed(1).replace(".", ",");
  const missingPtsText = sim.missingPoints.toFixed(1).replace(".", ",");
  const surplusPtsText = sim.surplusPoints.toFixed(1).replace(".", ",");

  return (
    <div className="space-y-4">
      <section
        aria-label="Simulador visual de pontos e carência"
        className="space-y-3.5 rounded-lg border bg-card p-3.5 text-xs"
      >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2 font-semibold text-foreground">
          <Gauge size={14} className="shrink-0 text-gold" />
          <span className="min-w-0 break-words">
            Simulador visual de regra de pontos e carência
          </span>
        </div>
        <div className="flex w-full flex-wrap items-center gap-1.5 sm:w-auto">
          {REFERENCE_PRESETS.map((preset) => (
            <Button
              key={preset.points}
              type="button"
              variant={targetPoints === preset.points ? "secondary" : "ghost"}
              size="sm"
              className="h-7 whitespace-nowrap px-2 text-[11px]"
              onClick={() => {
                onTargetPointsChange(preset.points);
              }}
            >
              {preset.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_110px] sm:items-center">
        <Label htmlFor="prev-target-points-input" className="text-xs text-muted-foreground">
          Meta de referência simulada (pontos)
        </Label>
        <Input
          id="prev-target-points-input"
          aria-label="Meta de referência simulada (pontos)"
          type="number"
          min="50"
          max="130"
          step="1"
          value={targetPoints}
          className="w-full min-w-0 tabular-nums"
          onChange={(event) => {
            const parsed = Number(event.target.value);
            onTargetPointsChange(Number.isFinite(parsed) && parsed > 0 ? parsed : 92);
          }}
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <span className="min-w-0 font-medium text-foreground">
            Regra de pontos ({sim.pointsProgressPct}%)
          </span>
          <span
            className="font-semibold text-foreground tabular-nums"
            data-testid="prev-sim-points-value"
          >
            {currentPtsText} / {sim.targetPoints} pts
          </span>
        </div>
        <Progress value={sim.pointsProgressPct} aria-label="Progresso na regra de pontos" />
        <p className="break-words text-[11px] text-muted-foreground" data-testid="prev-sim-points-delta">
          {sim.missingPoints > 0
            ? `Faltam ${missingPtsText} pontos para atingir a meta simulada.`
            : `Meta atingida (+${surplusPtsText} pontos acima da referência).`}
        </p>
      </div>

      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <span className="min-w-0 font-medium text-foreground">
            Carência simulada ({sim.carenciaProgressPct}%)
          </span>
          <span
            className="font-semibold text-foreground tabular-nums"
            data-testid="prev-sim-carencia-value"
          >
            {analysis.carenciaMonths} / {sim.carenciaTargetMonths} meses
          </span>
        </div>
        <Progress value={sim.carenciaProgressPct} aria-label="Progresso de carência" />
        <p
          className="break-words text-[11px] text-muted-foreground"
          data-testid="prev-sim-carencia-delta"
        >
          {sim.missingCarenciaMonths > 0
            ? `Faltam ${sim.missingCarenciaMonths} meses para completar 180 contribuições.`
            : "Carência mínima de 180 meses atingida."}
        </p>
      </div>
      </section>
      <PrevVersionedRuleCard analysis={analysis} />
    </div>
  );
}
