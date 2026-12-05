import type {
  AgreementFormValues,
  AgreementRecord,
  NewProposalInput,
  ProposalRound,
} from "@/features/conciliacao/types";
import type { DemoOfficeId } from "@/features/shared/types";

export function appendProposalInMemory(
  agreements: ReadonlyArray<AgreementRecord>,
  agreementId: string,
  input: NewProposalInput,
): Array<AgreementRecord> {
  const newRound: ProposalRound = {
    id: `rnd-mem-${Date.now()}`,
    dateLabel: "Agora (em memória)",
    author: input.author,
    amount: input.amount,
    installmentCondition: input.installmentCondition,
    notes: input.notes,
    resultingStatus: input.resultingStatus,
  };
  return agreements.map((item) => {
    if (item.id !== agreementId) {
      return item;
    }
    return {
      ...item,
      status: input.resultingStatus,
      currentOfferAmount: input.amount,
      history: [...item.history, newRound],
    };
  });
}

export function createAgreementInMemory(
  officeId: DemoOfficeId,
  values: AgreementFormValues,
): AgreementRecord {
  const stamp = Date.now();
  const initialRound: ProposalRound = {
    id: `rnd-mem-${stamp}`,
    dateLabel: "Agora (em memória)",
    author: "Escritório",
    amount: values.currentOfferAmount,
    installmentCondition:
      values.installmentsCount <= 1
        ? "Parcela única"
        : `${values.installmentsCount}x mensais`,
    notes: values.agreementSummary,
    resultingStatus: values.status,
  };
  return {
    id: `agr-mem-${stamp}`,
    officeId,
    ...values,
    history: [initialRound],
  };
}

export function updateAgreementInMemory(
  agreements: ReadonlyArray<AgreementRecord>,
  agreementId: string,
  values: AgreementFormValues,
): Array<AgreementRecord> {
  return agreements.map((item) =>
    item.id === agreementId ? { ...item, ...values } : item,
  );
}

export function applySimulationInMemory(
  agreements: ReadonlyArray<AgreementRecord>,
  agreementId: string,
  installmentsCount: number,
  attorneyFeesPercent: number,
): Array<AgreementRecord> {
  const safeInstallments = Math.min(36, Math.max(1, Math.round(installmentsCount)));
  const safeFeesPercent = Math.min(35, Math.max(10, Math.round(attorneyFeesPercent)));
  return agreements.map((item) =>
    item.id === agreementId
      ? {
          ...item,
          installmentsCount: safeInstallments,
          attorneyFeesPercent: safeFeesPercent,
        }
      : item,
  );
}
