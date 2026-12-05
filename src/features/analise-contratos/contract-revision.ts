import type { ContractAnalysis } from "@/features/analise-contratos/types";

export interface ContractRevisionSimulation {
  readonly remainingInstallments: number;
  readonly rateDifferencePp: number;
  readonly monthlySavingsBrl: number;
  readonly totalRemainingSavingsBrl: number;
}

export function calculateContractRevision(
  analysis: ContractAnalysis,
  simulatedReferenceRate: number,
): ContractRevisionSimulation {
  const remainingInstallments = Math.max(0, analysis.installmentsTotal - analysis.installmentsPaid);
  const safeSimulated = Number.isFinite(simulatedReferenceRate)
    ? Math.max(0, simulatedReferenceRate)
    : 0;
  const rateDifferencePp = Number((analysis.appliedMonthlyRate - safeSimulated).toFixed(2));
  const monthlySavingsBrl =
    analysis.appliedMonthlyRate > 0 && rateDifferencePp > 0
      ? Number(
          (
            analysis.installmentValueBrl *
            (rateDifferencePp / analysis.appliedMonthlyRate) *
            0.55
          ).toFixed(2),
        )
      : 0;
  const totalRemainingSavingsBrl = Number((monthlySavingsBrl * remainingInstallments).toFixed(2));
  return {
    remainingInstallments,
    rateDifferencePp,
    monthlySavingsBrl,
    totalRemainingSavingsBrl,
  };
}
