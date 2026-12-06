import { hasConfirmedCnis } from "@/features/analise-previdenciaria/prev-points-calc";
import type {
  PrevExactDaysInput,
  PrevPrecisionMode,
  PrevVersionedEligibilityStatus,
} from "@/features/analise-previdenciaria/prev-rules-table";
import { OUT_OF_SCOPE_POINTS_SPECIES } from "@/features/analise-previdenciaria/prev-rules-table";
import type { PrevAnalysis } from "@/features/analise-previdenciaria/types";

export interface VersionedOutcomeSummary {
  readonly eligibilityStatus: PrevVersionedEligibilityStatus;
  readonly statusLabel: string;
  readonly blockingReasons: ReadonlyArray<string>;
}

export function collectIncompleteDataReasons(
  analysis: PrevAnalysis,
  parsedYear: number | undefined,
  precisionMode: PrevPrecisionMode,
  exactDays: PrevExactDaysInput | undefined,
): ReadonlyArray<string> {
  const reasons: Array<string> = [];
  if (
    analysis.insuredName.trim().length === 0 ||
    analysis.birthDate.trim().length === 0 ||
    analysis.nitPis.trim().length === 0
  ) {
    reasons.push("Faltam dados obrigatórios de identificação do segurado.");
  }
  if (!Number.isFinite(analysis.ageYears) || analysis.ageYears <= 0) {
    reasons.push("Idade do segurado ausente ou inválida.");
  }
  if (
    !Number.isFinite(analysis.contributionYears) ||
    analysis.contributionYears < 0 ||
    !Number.isFinite(analysis.contributionMonths) ||
    analysis.contributionMonths < 0 ||
    analysis.contributionMonths > 11 ||
    !Number.isFinite(analysis.carenciaMonths) ||
    analysis.carenciaMonths < 0
  ) {
    reasons.push("Tempo de contribuição ou carência ausente ou inválido.");
  }
  if (!hasConfirmedCnis(analysis)) {
    reasons.push("CNIS atualizado pendente de confirmação no checklist.");
  }
  if (parsedYear === undefined) {
    reasons.push("Data de referência inválida (informe data AAAA-MM-DD a partir de 2019).");
  }
  if (precisionMode === "dias_exatos") {
    const totalDays = exactDays?.contributionTotalDays;
    const extraAgeDays = exactDays?.ageExtraDays ?? 0;
    if (totalDays === undefined || !Number.isFinite(totalDays) || totalDays < 0) {
      reasons.push("Informe o total de dias de contribuição no modo Dias exatos.");
    }
    if (!Number.isFinite(extraAgeDays) || extraAgeDays < 0 || extraAgeDays > 364) {
      reasons.push("Dias adicionais de idade devem estar entre 0 e 364.");
    }
  }
  return reasons;
}

export function buildUnmetRequirementsReasons(
  pointsMet: boolean,
  minContributionMet: boolean,
  carenciaMet: boolean,
): ReadonlyArray<string> {
  const reasons: Array<string> = [];
  if (pointsMet && !minContributionMet) {
    reasons.push(
      "Pontuação atingida, porém tempo mínimo de contribuição não cumprido (cumprimento cumulativo obrigatório).",
    );
  }
  if (!pointsMet && !minContributionMet) {
    reasons.push("Tempo mínimo de contribuição não atingido.");
  }
  if (!pointsMet) {
    reasons.push("Pontuação total abaixo do mínimo exigido na competência.");
  }
  if (!carenciaMet) {
    reasons.push("Carência mínima de 180 contribuições mensais não atingida.");
  }
  return reasons;
}

export function resolveEvaluationOutcome(
  analysis: PrevAnalysis,
  parsedYear: number | undefined,
  precisionMode: PrevPrecisionMode,
  exactDays: PrevExactDaysInput | undefined,
  pointsMet: boolean,
  minContributionMet: boolean,
  carenciaMet: boolean,
): VersionedOutcomeSummary {
  if (OUT_OF_SCOPE_POINTS_SPECIES.includes(analysis.species)) {
    return {
      eligibilityStatus: "blocked_out_of_scope",
      statusLabel: "Bloqueado · Espécie fora do escopo",
      blockingReasons: [
        `A espécie "${analysis.species}" está fora do escopo da regra de pontos do RGPS (EC 103/2019).`,
      ],
    };
  }
  const incompleteReasons = collectIncompleteDataReasons(
    analysis,
    parsedYear,
    precisionMode,
    exactDays,
  );
  if (incompleteReasons.length > 0) {
    return {
      eligibilityStatus: "blocked_incomplete_data",
      statusLabel: "Bloqueado · Dados obrigatórios ou CNIS incompletos",
      blockingReasons: incompleteReasons,
    };
  }
  if (!pointsMet || !minContributionMet || !carenciaMet) {
    return {
      eligibilityStatus: "requirements_not_met",
      statusLabel: "Requisitos não atingidos na data de referência",
      blockingReasons: buildUnmetRequirementsReasons(pointsMet, minContributionMet, carenciaMet),
    };
  }
  return {
    eligibilityStatus: "requirements_met_pending_review",
    statusLabel:
      precisionMode === "dias_exatos"
        ? "Critérios simulados atingidos · Requer conferência humana"
        : "Estimativa compatível · Sujeita à validação humana",
    blockingReasons: [],
  };
}
