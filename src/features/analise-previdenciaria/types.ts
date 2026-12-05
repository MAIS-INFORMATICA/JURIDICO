import type { DemoOfficeId } from "@/features/shared/types";

export type BenefitSpecies =
  "Aposentadoria por Idade" | "Tempo de Contribuição" | "Especial" | "BPC/LOAS" | "Auxílio-Doença";

export type PrevAnalysisStatus =
  "Apto à concessão" | "Pendência documental" | "Em revisão" | "Indeferido / Recurso";

<<<<<<< HEAD
export type InsuredGender = "Feminino" | "Masculino";

=======
>>>>>>> feat/estrutura-e-telas-front
export interface ChecklistDocItem {
  readonly id: string;
  readonly label: string;
  readonly required: boolean;
  readonly checked: boolean;
}

<<<<<<< HEAD
export interface NewChecklistDocInput {
  readonly label: string;
  readonly required: boolean;
}

=======
>>>>>>> feat/estrutura-e-telas-front
export interface PrevRuleComparison {
  readonly id: string;
  readonly ruleName: string;
  readonly requirement: string;
  readonly simulatedSituation: string;
  readonly eligible: boolean;
}

export interface PrevAnalysis {
  readonly id: string;
  readonly officeId: DemoOfficeId;
  readonly protocolCode: string;
  readonly insuredName: string;
  readonly maskedCpf: string;
<<<<<<< HEAD
  readonly birthDate: string;
  readonly ageYears: number;
  readonly gender: InsuredGender;
  readonly nitPis: string;
  readonly nbNumber?: string | undefined;
=======
>>>>>>> feat/estrutura-e-telas-front
  readonly species: BenefitSpecies;
  readonly status: PrevAnalysisStatus;
  readonly contributionYears: number;
  readonly contributionMonths: number;
  readonly carenciaMonths: number;
  readonly estimatedRmiBrl: number;
  readonly simulatedDer: string;
<<<<<<< HEAD
  readonly dibSimulated: string;
  readonly specialActivityTime: string;
  readonly responsible: string;
=======
>>>>>>> feat/estrutura-e-telas-front
  readonly checklist: ReadonlyArray<ChecklistDocItem>;
  readonly rules: ReadonlyArray<PrevRuleComparison>;
  readonly note: string;
}

export interface NewPrevAnalysisInput {
  readonly insuredName: string;
<<<<<<< HEAD
  readonly maskedCpf: string;
  readonly birthDate: string;
  readonly ageYears: number;
  readonly gender: InsuredGender;
  readonly nitPis: string;
  readonly nbNumber?: string | undefined;
=======
>>>>>>> feat/estrutura-e-telas-front
  readonly species: BenefitSpecies;
  readonly status: PrevAnalysisStatus;
  readonly contributionYears: number;
  readonly contributionMonths: number;
  readonly carenciaMonths: number;
  readonly estimatedRmiBrl: number;
<<<<<<< HEAD
  readonly simulatedDer: string;
  readonly dibSimulated: string;
  readonly specialActivityTime: string;
  readonly responsible: string;
=======
>>>>>>> feat/estrutura-e-telas-front
  readonly note: string;
}

export const BENEFIT_SPECIES: ReadonlyArray<BenefitSpecies> = [
  "Aposentadoria por Idade",
  "Tempo de Contribuição",
  "Especial",
  "BPC/LOAS",
  "Auxílio-Doença",
];

export const PREV_STATUSES: ReadonlyArray<PrevAnalysisStatus> = [
  "Apto à concessão",
  "Pendência documental",
  "Em revisão",
  "Indeferido / Recurso",
];

<<<<<<< HEAD
export const INSURED_GENDERS: ReadonlyArray<InsuredGender> = ["Feminino", "Masculino"];

=======
>>>>>>> feat/estrutura-e-telas-front
export const PREV_STATUS_BADGE_CLASSES: Record<PrevAnalysisStatus, string> = {
  "Apto à concessão":
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  "Pendência documental": "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  "Em revisão": "border-primary/30 bg-primary/10 text-primary",
  "Indeferido / Recurso": "border-destructive/30 bg-destructive/10 text-destructive",
};

const PREV_BRL_FORMATTER = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatPrevBrl(value: number): string {
  return PREV_BRL_FORMATTER.format(value);
}

export function formatContributionTime(years: number, months: number): string {
  return `${years}a ${months}m`;
}

export interface ChecklistProgress {
  readonly completed: number;
  readonly total: number;
  readonly percentage: number;
}

export function getChecklistProgress(
  checklist: ReadonlyArray<ChecklistDocItem>,
): ChecklistProgress {
  const total = checklist.length;
  const completed = checklist.filter((item) => item.checked).length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { completed, total, percentage };
}
