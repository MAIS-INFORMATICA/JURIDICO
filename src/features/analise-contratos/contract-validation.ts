import type { RawContractFormValues } from "@/features/analise-contratos/contract-form-defaults";
import type {
  ClauseAttentionLevel,
  NewContractClauseInput,
  NewContractSimulationInput,
} from "@/features/analise-contratos/types";

function parsePositiveNumber(raw: string): number | null {
  const parsed = Number(raw.replace(",", "."));
  if (Number.isNaN(parsed) || parsed <= 0) {
    return null;
  }
  return parsed;
}

function parseNonNegativeInteger(raw: string): number | null {
  const parsed = Number(raw);
  if (!Number.isInteger(parsed) || parsed < 0) {
    return null;
  }
  return parsed;
}

export function validateContractForm(
  raw: RawContractFormValues,
): { readonly input: NewContractSimulationInput } | { readonly error: string } {
  const missingText =
    raw.clientName.trim().length === 0 ||
    raw.bankName.trim().length === 0 ||
    raw.contractCode.trim().length === 0 ||
    raw.contractDate.trim().length === 0 ||
    raw.responsible.trim().length === 0 ||
    raw.clauseTitle.trim().length === 0;
  if (missingText) {
    return {
      error: "Preencha cliente, banco, código, data da contratação, responsável e cláusula.",
    };
  }
  const appliedMonthlyRate = parsePositiveNumber(raw.appliedRate);
  const referenceMonthlyRate = parsePositiveNumber(raw.referenceRate);
  const cetMonthlyRate = parsePositiveNumber(raw.cetRate);
  const financedAmountBrl = parsePositiveNumber(raw.financedAmount);
  const revisionPotentialBrl = parsePositiveNumber(raw.revisionPotential);
  const installmentValueBrl = parsePositiveNumber(raw.installmentValue);
  const installmentsTotal = parseNonNegativeInteger(raw.installmentsTotal);
  const installmentsPaid = parseNonNegativeInteger(raw.installmentsPaid);
  if (
    appliedMonthlyRate === null ||
    referenceMonthlyRate === null ||
    cetMonthlyRate === null ||
    financedAmountBrl === null ||
    revisionPotentialBrl === null ||
    installmentValueBrl === null ||
    installmentsTotal === null ||
    installmentsTotal <= 0 ||
    installmentsPaid === null ||
    installmentsPaid > installmentsTotal
  ) {
    return {
      error: "Informe taxas, valores e parcelas consistentes (pagas <= total de parcelas).",
    };
  }
  return {
    input: {
      clientName: raw.clientName,
      bankName: raw.bankName,
      contractCode: raw.contractCode,
      modality: raw.modality,
      risk: raw.risk,
      amortizationSystem: raw.amortizationSystem,
      appliedMonthlyRate,
      referenceMonthlyRate,
      cetMonthlyRate,
      financedAmountBrl,
      revisionPotentialBrl,
      installmentsTotal,
      installmentsPaid,
      installmentValueBrl,
      contractDate: raw.contractDate,
      responsible: raw.responsible,
      clauseTitle: raw.clauseTitle,
      note:
        raw.note.trim().length > 0
          ? raw.note
          : "Simulação registrada manualmente em memória local para validação visual.",
    },
  };
}

export function validateNewClauseForm(
  title: string,
  attention: ClauseAttentionLevel,
  summary: string,
  impactRaw: string,
): { readonly clause: NewContractClauseInput } | { readonly error: string } {
  if (title.trim().length === 0 || summary.trim().length === 0) {
    return { error: "Informe título e resumo da cláusula sinalizada." };
  }
  const estimatedImpactBrl = parsePositiveNumber(impactRaw);
  if (estimatedImpactBrl === null) {
    return { error: "Informe um impacto estimado positivo em R$." };
  }
  return {
    clause: {
      title,
      attention,
      summary,
      estimatedImpactBrl,
    },
  };
}
