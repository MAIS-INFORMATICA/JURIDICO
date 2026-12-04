import type {
  AmortizationSystem,
  ContractAnalysis,
  ContractModality,
  ContractRisk,
} from "@/features/analise-contratos/types";

export interface RawContractFormValues {
  readonly clientName: string;
  readonly bankName: string;
  readonly contractCode: string;
  readonly modality: ContractModality;
  readonly risk: ContractRisk;
  readonly amortizationSystem: AmortizationSystem;
  readonly appliedRate: string;
  readonly referenceRate: string;
  readonly cetRate: string;
  readonly financedAmount: string;
  readonly revisionPotential: string;
  readonly installmentsTotal: string;
  readonly installmentsPaid: string;
  readonly installmentValue: string;
  readonly contractDate: string;
  readonly responsible: string;
  readonly clauseTitle: string;
  readonly note: string;
}

export function buildContractFormValues(
  editingAnalysis: ContractAnalysis | null,
): RawContractFormValues {
  if (editingAnalysis === null) {
    return {
      clientName: "",
      bankName: "",
      contractCode: "",
      modality: "Consignado",
      risk: "Alto",
      amortizationSystem: "Price",
      appliedRate: "2.90",
      referenceRate: "1.72",
      cetRate: "3.25",
      financedAmount: "35000",
      revisionPotential: "8500",
      installmentsTotal: "48",
      installmentsPaid: "12",
      installmentValue: "1120",
      contractDate: "04/12/2026",
      responsible: "Dra. Helena Vasconcelos",
      clauseTitle: "Seguro prestamista embutido",
      note: "",
    };
  }
  return {
    clientName: editingAnalysis.clientName,
    bankName: editingAnalysis.bankName,
    contractCode: editingAnalysis.contractCode,
    modality: editingAnalysis.modality,
    risk: editingAnalysis.risk,
    amortizationSystem: editingAnalysis.amortizationSystem,
    appliedRate: String(editingAnalysis.appliedMonthlyRate),
    referenceRate: String(editingAnalysis.referenceMonthlyRate),
    cetRate: String(editingAnalysis.cetMonthlyRate),
    financedAmount: String(editingAnalysis.financedAmountBrl),
    revisionPotential: String(editingAnalysis.revisionPotentialBrl),
    installmentsTotal: String(editingAnalysis.installmentsTotal),
    installmentsPaid: String(editingAnalysis.installmentsPaid),
    installmentValue: String(editingAnalysis.installmentValueBrl),
    contractDate: editingAnalysis.contractDate,
    responsible: editingAnalysis.responsible,
    clauseTitle: editingAnalysis.clauses[0]?.title ?? "Cláusula revisional principal",
    note: editingAnalysis.note,
  };
}
