import type { BenefitSpecies, InsuredGender } from "@/features/analise-previdenciaria/types";

export type PrevVersionedRuleId = "rgps_pontos_geral" | "rgps_pontos_professor";
export type PrevPrecisionMode = "resumido" | "dias_exatos";
export type PrevVersionedEligibilityStatus =
  | "requirements_met_pending_review"
  | "requirements_not_met"
  | "blocked_incomplete_data"
  | "blocked_out_of_scope";

export interface PrevVersionedYearRow {
  readonly year: number;
  readonly femalePoints: number;
  readonly malePoints: number;
}

export interface PrevVersionedRuleDefinition {
  readonly id: PrevVersionedRuleId;
  readonly label: string;
  readonly shortLabel: string;
  readonly minContributionYearsFemale: number;
  readonly minContributionYearsMale: number;
  readonly carenciaMonths: number;
  readonly officialSource: string;
  readonly baseRow: PrevVersionedYearRow;
  readonly capRow: PrevVersionedYearRow;
  readonly table: ReadonlyArray<PrevVersionedYearRow>;
}

export interface PrevExactDaysInput {
  readonly ageExtraDays?: number | undefined;
  readonly contributionTotalDays?: number | undefined;
}

export const RGPS_GENERAL_POINTS_TABLE: ReadonlyArray<PrevVersionedYearRow> = [
  { year: 2019, femalePoints: 86, malePoints: 96 },
  { year: 2020, femalePoints: 87, malePoints: 97 },
  { year: 2021, femalePoints: 88, malePoints: 98 },
  { year: 2022, femalePoints: 89, malePoints: 99 },
  { year: 2023, femalePoints: 90, malePoints: 100 },
  { year: 2024, femalePoints: 91, malePoints: 101 },
  { year: 2025, femalePoints: 92, malePoints: 102 },
  { year: 2026, femalePoints: 93, malePoints: 103 },
  { year: 2027, femalePoints: 94, malePoints: 104 },
  { year: 2028, femalePoints: 95, malePoints: 105 },
  { year: 2029, femalePoints: 96, malePoints: 105 },
  { year: 2030, femalePoints: 97, malePoints: 105 },
  { year: 2031, femalePoints: 98, malePoints: 105 },
  { year: 2032, femalePoints: 99, malePoints: 105 },
  { year: 2033, femalePoints: 100, malePoints: 105 },
];

export const RGPS_PROFESSOR_POINTS_TABLE: ReadonlyArray<PrevVersionedYearRow> = [
  { year: 2019, femalePoints: 81, malePoints: 91 },
  { year: 2020, femalePoints: 82, malePoints: 92 },
  { year: 2021, femalePoints: 83, malePoints: 93 },
  { year: 2022, femalePoints: 84, malePoints: 94 },
  { year: 2023, femalePoints: 85, malePoints: 95 },
  { year: 2024, femalePoints: 86, malePoints: 96 },
  { year: 2025, femalePoints: 87, malePoints: 97 },
  { year: 2026, femalePoints: 88, malePoints: 98 },
  { year: 2027, femalePoints: 89, malePoints: 99 },
  { year: 2028, femalePoints: 90, malePoints: 100 },
  { year: 2029, femalePoints: 91, malePoints: 100 },
  { year: 2030, femalePoints: 92, malePoints: 100 },
];

const GENERAL_POINTS_RULE: PrevVersionedRuleDefinition = {
  id: "rgps_pontos_geral",
  label: "Regra geral por pontos (EC 103/2019, art. 15)",
  shortLabel: "Regra geral (EC 103/2019)",
  minContributionYearsFemale: 30,
  minContributionYearsMale: 35,
  carenciaMonths: 180,
  officialSource: "EC 103/2019, art. 15 · Referência INSS (RGPS)",
  baseRow: { year: 2019, femalePoints: 86, malePoints: 96 },
  capRow: { year: 2033, femalePoints: 100, malePoints: 105 },
  table: RGPS_GENERAL_POINTS_TABLE,
};

const PROFESSOR_POINTS_RULE: PrevVersionedRuleDefinition = {
  id: "rgps_pontos_professor",
  label: "Professor RGPS por pontos (EC 103/2019, art. 15, § 2º)",
  shortLabel: "Professor RGPS (EC 103/2019)",
  minContributionYearsFemale: 25,
  minContributionYearsMale: 30,
  carenciaMonths: 180,
  officialSource: "EC 103/2019, art. 15, § 2º · Referência INSS (RGPS)",
  baseRow: { year: 2019, femalePoints: 81, malePoints: 91 },
  capRow: { year: 2030, femalePoints: 92, malePoints: 100 },
  table: RGPS_PROFESSOR_POINTS_TABLE,
};

export const PREV_VERSIONED_RULES: ReadonlyArray<PrevVersionedRuleDefinition> = [
  GENERAL_POINTS_RULE,
  PROFESSOR_POINTS_RULE,
];

export const OUT_OF_SCOPE_POINTS_SPECIES: ReadonlyArray<BenefitSpecies> = [
  "Especial",
  "BPC/LOAS",
  "Auxílio-Doença",
];

export function getVersionedRuleDefinition(
  ruleId: PrevVersionedRuleId,
): PrevVersionedRuleDefinition {
  const found = PREV_VERSIONED_RULES.find((rule) => rule.id === ruleId);
  return found ?? GENERAL_POINTS_RULE;
}

export function resolveYearPointsRequirement(
  rule: PrevVersionedRuleDefinition,
  year: number,
  gender: InsuredGender,
): number {
  const matched = rule.table.find((row) => row.year === year);
  const selectedRow = matched ?? (year > rule.capRow.year ? rule.capRow : rule.baseRow);
  return gender === "Feminino" ? selectedRow.femalePoints : selectedRow.malePoints;
}
