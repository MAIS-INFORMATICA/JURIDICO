import type { PrevAnalysis } from "@/features/analise-previdenciaria/types";

export interface PrevPointsSimulation {
  readonly currentPoints: number;
  readonly targetPoints: number;
  readonly missingPoints: number;
  readonly surplusPoints: number;
  readonly pointsProgressPct: number;
  readonly carenciaTargetMonths: number;
  readonly missingCarenciaMonths: number;
  readonly carenciaProgressPct: number;
}

export function getDefaultTargetPoints(analysis: PrevAnalysis): number {
  return analysis.gender === "Feminino" ? 92 : 102;
}

export function calculatePrevPointsSimulation(
  analysis: PrevAnalysis,
  targetPoints: number,
): PrevPointsSimulation {
  const safeTarget = Number.isFinite(targetPoints) && targetPoints > 0 ? targetPoints : 92;
  const currentPoints = Number(
    (analysis.ageYears + analysis.contributionYears + analysis.contributionMonths / 12).toFixed(1),
  );
  const missingPoints = Number(Math.max(0, safeTarget - currentPoints).toFixed(1));
  const surplusPoints = Number(Math.max(0, currentPoints - safeTarget).toFixed(1));
  const pointsProgressPct = Math.min(100, Math.round((currentPoints / safeTarget) * 100));
  const carenciaTargetMonths = 180;
  const missingCarenciaMonths = Math.max(0, carenciaTargetMonths - analysis.carenciaMonths);
  const carenciaProgressPct = Math.min(
    100,
    Math.round((analysis.carenciaMonths / carenciaTargetMonths) * 100),
  );

  return {
    currentPoints,
    targetPoints: safeTarget,
    missingPoints,
    surplusPoints,
    pointsProgressPct,
    carenciaTargetMonths,
    missingCarenciaMonths,
    carenciaProgressPct,
  };
}
