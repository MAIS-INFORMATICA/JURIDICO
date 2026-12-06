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

const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/u;

export function parseReferenceYear(referenceDate: string): number | undefined {
  const match = ISO_DATE_RE.exec(referenceDate.trim());
  if (match === null) {
    return undefined;
  }
  const year = Math.trunc(Number(match[1] ?? ""));
  const month = Math.trunc(Number(match[2] ?? ""));
  const day = Math.trunc(Number(match[3] ?? ""));
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return undefined;
  }
  const probe = new Date(Date.UTC(year, month - 1, day));
  const validCalendarDate =
    probe.getUTCFullYear() === year &&
    probe.getUTCMonth() === month - 1 &&
    probe.getUTCDate() === day;
  if (!validCalendarDate || year < 2019) {
    return undefined;
  }
  return year;
}

export function hasConfirmedCnis(analysis: PrevAnalysis): boolean {
  return analysis.checklist.some(
    (item) => item.label.toLowerCase().includes("cnis") && item.checked,
  );
}

export function estimateContributionTotalDays(analysis: PrevAnalysis): number {
  return Math.max(0, analysis.contributionYears * 365 + analysis.contributionMonths * 30);
}

export function formatDecimalPtBr(value: number, decimals: number): string {
  return value.toFixed(decimals).replace(".", ",");
}

export function calculateRatioPercent(achieved: number, required: number): number {
  if (required <= 0) {
    return 0;
  }
  return Math.min(100, Math.round((achieved / required) * 100));
}
