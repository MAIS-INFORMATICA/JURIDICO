import { SILVA_CONTRACT_ANALYSES } from "@/features/analise-contratos/fixtures-silva";
import { TOCANTINS_CONTRACT_ANALYSES } from "@/features/analise-contratos/fixtures-tocantins";
import type {
  ClauseAttentionLevel,
  ContractAnalysis,
  NewContractSimulationInput,
} from "@/features/analise-contratos/types";
import type { DemoOfficeId } from "@/features/shared/types";

export const INITIAL_CONTRACT_ANALYSES: ReadonlyArray<ContractAnalysis> = [
  ...SILVA_CONTRACT_ANALYSES,
  ...TOCANTINS_CONTRACT_ANALYSES,
];

function resolveAttentionLevel(risk: NewContractSimulationInput["risk"]): ClauseAttentionLevel {
  if (risk === "Alto") {
    return "Crítico";
  }
  if (risk === "Médio") {
    return "Moderado";
  }
  return "Informativo";
}

export function createSimulatedContractAnalysis(
  officeId: DemoOfficeId,
  input: NewContractSimulationInput,
): ContractAnalysis {
  const timestamp = Date.now().toString().slice(-6);
  return {
    id: `ctr-sim-${timestamp}`,
    officeId,
    contractCode: input.contractCode.trim(),
    clientName: input.clientName.trim(),
    bankName: input.bankName.trim(),
    modality: input.modality,
    appliedMonthlyRate: input.appliedMonthlyRate,
    referenceMonthlyRate: input.referenceMonthlyRate,
    financedAmountBrl: input.financedAmountBrl,
    revisionPotentialBrl: input.revisionPotentialBrl,
    installmentsTotal: 48,
    installmentsPaid: 12,
    risk: input.risk,
    analyzedAt: "04/12/2026",
    note: input.note.trim(),
    clauses: [
      {
        id: `cl-sim-${timestamp}`,
        title: input.clauseTitle.trim(),
        attention: resolveAttentionLevel(input.risk),
        summary: "Cláusula registrada manualmente em simulação demonstrativa local.",
        estimatedImpactBrl: input.revisionPotentialBrl,
      },
    ],
  };
}
