import type { DemoOfficeId } from "@/features/shared/types";

export type ContractModality = "Consignado" | "Veículo" | "Cartão RMC" | "Capital de giro";

export type ContractRisk = "Alto" | "Médio" | "Baixo";

export type ClauseAttentionLevel = "Crítico" | "Moderado" | "Informativo";

<<<<<<< HEAD
export type AmortizationSystem = "Price" | "SAC" | "Simples";

=======
>>>>>>> feat/estrutura-e-telas-front
export interface ContractClauseFlag {
  readonly id: string;
  readonly title: string;
  readonly attention: ClauseAttentionLevel;
  readonly summary: string;
  readonly estimatedImpactBrl: number;
}

<<<<<<< HEAD
export interface NewContractClauseInput {
  readonly title: string;
  readonly attention: ClauseAttentionLevel;
  readonly summary: string;
  readonly estimatedImpactBrl: number;
}

=======
>>>>>>> feat/estrutura-e-telas-front
export interface ContractAnalysis {
  readonly id: string;
  readonly officeId: DemoOfficeId;
  readonly contractCode: string;
  readonly clientName: string;
  readonly bankName: string;
  readonly modality: ContractModality;
  readonly appliedMonthlyRate: number;
  readonly referenceMonthlyRate: number;
<<<<<<< HEAD
  readonly cetMonthlyRate: number;
=======
>>>>>>> feat/estrutura-e-telas-front
  readonly financedAmountBrl: number;
  readonly revisionPotentialBrl: number;
  readonly installmentsTotal: number;
  readonly installmentsPaid: number;
<<<<<<< HEAD
  readonly installmentValueBrl: number;
  readonly contractDate: string;
  readonly amortizationSystem: AmortizationSystem;
  readonly responsible: string;
=======
>>>>>>> feat/estrutura-e-telas-front
  readonly risk: ContractRisk;
  readonly analyzedAt: string;
  readonly clauses: ReadonlyArray<ContractClauseFlag>;
  readonly note: string;
}

export interface NewContractSimulationInput {
  readonly clientName: string;
  readonly bankName: string;
  readonly contractCode: string;
  readonly modality: ContractModality;
  readonly appliedMonthlyRate: number;
  readonly referenceMonthlyRate: number;
<<<<<<< HEAD
  readonly cetMonthlyRate: number;
  readonly financedAmountBrl: number;
  readonly revisionPotentialBrl: number;
  readonly installmentsTotal: number;
  readonly installmentsPaid: number;
  readonly installmentValueBrl: number;
  readonly contractDate: string;
  readonly amortizationSystem: AmortizationSystem;
  readonly responsible: string;
=======
  readonly financedAmountBrl: number;
  readonly revisionPotentialBrl: number;
>>>>>>> feat/estrutura-e-telas-front
  readonly risk: ContractRisk;
  readonly clauseTitle: string;
  readonly note: string;
}

export const CONTRACT_MODALITIES: ReadonlyArray<ContractModality> = [
  "Consignado",
  "Veículo",
  "Cartão RMC",
  "Capital de giro",
];

export const CONTRACT_RISKS: ReadonlyArray<ContractRisk> = ["Alto", "Médio", "Baixo"];

<<<<<<< HEAD
export const AMORTIZATION_SYSTEMS: ReadonlyArray<AmortizationSystem> = ["Price", "SAC", "Simples"];

export const CLAUSE_ATTENTION_LEVELS: ReadonlyArray<ClauseAttentionLevel> = [
  "Crítico",
  "Moderado",
  "Informativo",
];

=======
>>>>>>> feat/estrutura-e-telas-front
export const RISK_BADGE_CLASSES: Record<ContractRisk, string> = {
  Alto: "border-destructive/30 bg-destructive/10 text-destructive",
  Médio: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  Baixo: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
};

export const ATTENTION_BADGE_CLASSES: Record<ClauseAttentionLevel, string> = {
  Crítico: "border-destructive/30 bg-destructive/10 text-destructive",
  Moderado: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  Informativo: "border-border bg-muted text-muted-foreground",
};

const BRL_FORMATTER = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatContractBrl(value: number): string {
  return BRL_FORMATTER.format(value);
}

export function formatMonthlyRate(rate: number): string {
  return `${rate.toFixed(2).replace(".", ",")}% a.m.`;
}
