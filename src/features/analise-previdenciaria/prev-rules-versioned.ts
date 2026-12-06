import { parseReferenceYear } from "@/features/analise-previdenciaria/prev-points-calc";
import {
  getVersionedRuleDefinition,
  resolveYearPointsRequirement,
} from "@/features/analise-previdenciaria/prev-rules-table";
import type {
  PrevExactDaysInput,
  PrevPrecisionMode,
  PrevVersionedEligibilityStatus,
  PrevVersionedRuleId,
} from "@/features/analise-previdenciaria/prev-rules-table";
import { resolveEvaluationOutcome } from "@/features/analise-previdenciaria/prev-rules-validation";
import type { PrevAnalysis } from "@/features/analise-previdenciaria/types";

export interface VersionedPointsEvaluation {
  readonly ruleId: PrevVersionedRuleId;
  readonly ruleLabel: string;
  readonly officialSource: string;
  readonly referenceDate: string;
  readonly referenceYear: number;
  readonly precisionMode: PrevPrecisionMode;
  readonly isEstimate: boolean;
  readonly precisionNotice: string;
  readonly humanReviewNotice: string;
  readonly eligibilityStatus: PrevVersionedEligibilityStatus;
  readonly statusLabel: string;
  readonly eligible: boolean;
  readonly currentPoints: number;
  readonly requiredPoints: number;
  readonly missingPoints: number;
  readonly contributionYearsAchieved: number;
  readonly minContributionYearsRequired: number;
  readonly missingContributionYears: number;
  readonly carenciaMonthsAchieved: number;
  readonly minCarenciaMonthsRequired: number;
  readonly missingCarenciaMonths: number;
  readonly pointsMet: boolean;
  readonly minContributionMet: boolean;
  readonly carenciaMet: boolean;
  readonly blockingReasons: ReadonlyArray<string>;
}

const HUMAN_REVIEW_NOTICE =
  "Simulação orientativa: não substitui análise jurídica humana nem gera elegibilidade automática.";

export function evaluateVersionedPointsRule(
  analysis: PrevAnalysis,
  ruleId: PrevVersionedRuleId,
  referenceDate: string,
  precisionMode: PrevPrecisionMode,
  exactDays?: PrevExactDaysInput,
): VersionedPointsEvaluation {
  const rule = getVersionedRuleDefinition(ruleId);
  const parsedYear = parseReferenceYear(referenceDate);
  const requiredPoints = resolveYearPointsRequirement(
    rule,
    parsedYear ?? 2026,
    analysis.gender,
  );
  const minContributionYearsRequired =
    analysis.gender === "Feminino"
      ? rule.minContributionYearsFemale
      : rule.minContributionYearsMale;
  const minCarenciaMonthsRequired = rule.carenciaMonths;

  const isExactMode = precisionMode === "dias_exatos";
  const rawExactDays = exactDays?.contributionTotalDays;
  const safeExactDays =
    rawExactDays !== undefined && Number.isFinite(rawExactDays) ? Math.max(0, rawExactDays) : 0;
  const rawAgeDays = exactDays?.ageExtraDays;
  const safeAgeDays =
    rawAgeDays !== undefined && Number.isFinite(rawAgeDays)
      ? Math.min(364, Math.max(0, rawAgeDays))
      : 0;

  const rawContributionYears = isExactMode
    ? safeExactDays / 365
    : analysis.contributionYears + analysis.contributionMonths / 12;
  const decimals = isExactMode ? 2 : 1;
  const contributionYearsAchieved = Number(rawContributionYears.toFixed(decimals));
  const rawPoints = isExactMode
    ? analysis.ageYears + safeAgeDays / 365 + rawContributionYears
    : analysis.ageYears + rawContributionYears;
  const currentPoints = Number(rawPoints.toFixed(decimals));
  const missingPoints = Number(Math.max(0, requiredPoints - currentPoints).toFixed(decimals));
  const missingContributionYears = Number(
    Math.max(0, minContributionYearsRequired - rawContributionYears).toFixed(decimals),
  );
  const missingCarenciaMonths = Math.max(0, minCarenciaMonthsRequired - analysis.carenciaMonths);

  const pointsMet = currentPoints >= requiredPoints;
  const minContributionMet = isExactMode
    ? safeExactDays >= minContributionYearsRequired * 365
    : analysis.contributionYears * 12 + analysis.contributionMonths >=
      minContributionYearsRequired * 12;
  const carenciaMet = analysis.carenciaMonths >= minCarenciaMonthsRequired;

  const precisionNotice = isExactMode
    ? "Modo dias exatos (base 365 dias/ano): cálculo referencial sujeito à conferência humana dos vínculos."
    : "Modo resumido (estimativa em anos/meses): apenas estimativa preliminar sujeita à validação humana com CNIS completo em dias.";

  const outcome = resolveEvaluationOutcome(
    analysis,
    parsedYear,
    precisionMode,
    exactDays,
    pointsMet,
    minContributionMet,
    carenciaMet,
  );

  return {
    ruleId: rule.id,
    ruleLabel: rule.label,
    officialSource: rule.officialSource,
    referenceDate,
    referenceYear: parsedYear ?? 0,
    precisionMode,
    isEstimate: !isExactMode,
    precisionNotice,
    humanReviewNotice: HUMAN_REVIEW_NOTICE,
    eligibilityStatus: outcome.eligibilityStatus,
    statusLabel: outcome.statusLabel,
    eligible: outcome.eligibilityStatus === "requirements_met_pending_review",
    currentPoints,
    requiredPoints,
    missingPoints,
    contributionYearsAchieved,
    minContributionYearsRequired,
    missingContributionYears,
    carenciaMonthsAchieved: analysis.carenciaMonths,
    minCarenciaMonthsRequired,
    missingCarenciaMonths,
    pointsMet,
    minContributionMet,
    carenciaMet,
    blockingReasons: outcome.blockingReasons,
  };
}
