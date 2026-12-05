import { SILVA_CONTRACT_ANALYSES } from "@/features/analise-contratos/fixtures-silva";
<<<<<<< HEAD
import { SILVA_EXTRA_CONTRACT_ANALYSES } from "@/features/analise-contratos/fixtures-silva-extra";
=======
>>>>>>> feat/estrutura-e-telas-front
import { TOCANTINS_CONTRACT_ANALYSES } from "@/features/analise-contratos/fixtures-tocantins";
import type {
  ClauseAttentionLevel,
  ContractAnalysis,
<<<<<<< HEAD
  NewContractClauseInput,
=======
>>>>>>> feat/estrutura-e-telas-front
  NewContractSimulationInput,
} from "@/features/analise-contratos/types";
import type { DemoOfficeId } from "@/features/shared/types";

export const INITIAL_CONTRACT_ANALYSES: ReadonlyArray<ContractAnalysis> = [
  ...SILVA_CONTRACT_ANALYSES,
<<<<<<< HEAD
  ...SILVA_EXTRA_CONTRACT_ANALYSES,
=======
>>>>>>> feat/estrutura-e-telas-front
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
<<<<<<< HEAD
    cetMonthlyRate: input.cetMonthlyRate,
    financedAmountBrl: input.financedAmountBrl,
    revisionPotentialBrl: input.revisionPotentialBrl,
    installmentsTotal: input.installmentsTotal,
    installmentsPaid: input.installmentsPaid,
    installmentValueBrl: input.installmentValueBrl,
    contractDate: input.contractDate.trim(),
    amortizationSystem: input.amortizationSystem,
    responsible: input.responsible.trim(),
=======
    financedAmountBrl: input.financedAmountBrl,
    revisionPotentialBrl: input.revisionPotentialBrl,
    installmentsTotal: 48,
    installmentsPaid: 12,
>>>>>>> feat/estrutura-e-telas-front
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
<<<<<<< HEAD

export function applyContractEdit(
  analysis: ContractAnalysis,
  input: NewContractSimulationInput,
): ContractAnalysis {
  const firstClause = analysis.clauses[0];
  const updatedClauses =
    firstClause === undefined
      ? analysis.clauses
      : [{ ...firstClause, title: input.clauseTitle.trim() }, ...analysis.clauses.slice(1)];
  return {
    ...analysis,
    contractCode: input.contractCode.trim(),
    clientName: input.clientName.trim(),
    bankName: input.bankName.trim(),
    modality: input.modality,
    appliedMonthlyRate: input.appliedMonthlyRate,
    referenceMonthlyRate: input.referenceMonthlyRate,
    cetMonthlyRate: input.cetMonthlyRate,
    financedAmountBrl: input.financedAmountBrl,
    revisionPotentialBrl: input.revisionPotentialBrl,
    installmentsTotal: input.installmentsTotal,
    installmentsPaid: input.installmentsPaid,
    installmentValueBrl: input.installmentValueBrl,
    contractDate: input.contractDate.trim(),
    amortizationSystem: input.amortizationSystem,
    responsible: input.responsible.trim(),
    risk: input.risk,
    note: input.note.trim(),
    clauses: updatedClauses,
  };
}

export function addContractClauseToAnalysis(
  analysis: ContractAnalysis,
  clauseInput: NewContractClauseInput,
): ContractAnalysis {
  const suffix = `${Date.now().toString().slice(-5)}-${analysis.clauses.length + 1}`;
  const nextClause = {
    id: `cl-add-${suffix}`,
    title: clauseInput.title.trim(),
    attention: clauseInput.attention,
    summary: clauseInput.summary.trim(),
    estimatedImpactBrl: clauseInput.estimatedImpactBrl,
  };
  const updatedPotential =
    Math.round((analysis.revisionPotentialBrl + clauseInput.estimatedImpactBrl) * 100) / 100;
  return {
    ...analysis,
    revisionPotentialBrl: updatedPotential,
    clauses: [...analysis.clauses, nextClause],
  };
}
=======
>>>>>>> feat/estrutura-e-telas-front
