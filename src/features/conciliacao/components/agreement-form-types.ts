import type {
  AgreementFormValues,
  AgreementRecord,
  ConciliacaoModalidade,
  ConciliacaoStatus,
} from "@/features/conciliacao/types";
import type { AreaJuridica } from "@/features/shared/types";

export interface AgreementFormDraft {
  readonly processId: string;
  readonly clientId: string;
  readonly clientName: string;
  readonly processNumber: string;
  readonly opposingParty: string;
  readonly area: AreaJuridica;
  readonly status: ConciliacaoStatus;
  readonly responsible: string;
  readonly claimedAmountText: string;
  readonly currentOfferAmountText: string;
  readonly attorneyFeesPercentText: string;
  readonly installmentsCountText: string;
  readonly paymentDueDate: string;
  readonly modality: ConciliacaoModalidade;
  readonly mediatorOrChamber: string;
  readonly locationOrRoom: string;
  readonly nextHearingLabel: string;
  readonly agreementSummary: string;
}

export function buildAgreementFormDraft(
  editingAgreement: AgreementRecord | undefined,
  defaultResponsible: string,
  defaultArea: AreaJuridica,
): AgreementFormDraft {
  if (editingAgreement !== undefined) {
    return {
      processId: editingAgreement.processId ?? "",
      clientId: editingAgreement.clientId ?? "",
      clientName: editingAgreement.clientName,
      processNumber: editingAgreement.processNumber,
      opposingParty: editingAgreement.opposingParty,
      area: editingAgreement.area,
      status: editingAgreement.status,
      responsible: editingAgreement.responsible,
      claimedAmountText: String(editingAgreement.claimedAmount),
      currentOfferAmountText: String(editingAgreement.currentOfferAmount),
      attorneyFeesPercentText: String(editingAgreement.attorneyFeesPercent),
      installmentsCountText: String(editingAgreement.installmentsCount),
      paymentDueDate: editingAgreement.paymentDueDate,
      modality: editingAgreement.modality,
      mediatorOrChamber: editingAgreement.mediatorOrChamber,
      locationOrRoom: editingAgreement.locationOrRoom,
      nextHearingLabel: editingAgreement.nextHearingLabel,
      agreementSummary: editingAgreement.agreementSummary,
    };
  }
  return {
    processId: "",
    clientId: "",
    clientName: "",
    processNumber: "",
    opposingParty: "",
    area: defaultArea,
    status: "Em negociação",
    responsible: defaultResponsible,
    claimedAmountText: "30000",
    currentOfferAmountText: "21000",
    attorneyFeesPercentText: "25",
    installmentsCountText: "1",
    paymentDueDate: "30/01/2027",
    modality: "Videoconferência",
    mediatorOrChamber: "CEJUSC Central (simulação)",
    locationOrRoom: "Sala Virtual 01",
    nextHearingLabel: "22/01/2027 · 14:00 (CEJUSC)",
    agreementSummary: "",
  };
}

function fallbackText(value: string, fallback: string): string {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

function parsePositiveNumber(text: string, fallback: number): number {
  const parsed = Number(text.replaceAll(",", "."));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function parseAgreementFormDraft(
  draft: AgreementFormDraft,
  defaultResponsible: string,
):
  | { readonly ok: true; readonly values: AgreementFormValues }
  | { readonly ok: false; readonly error: string } {
  if (draft.clientName.trim().length === 0 || draft.opposingParty.trim().length === 0) {
    return {
      ok: false,
      error: "Informe ao menos o cliente fictício e a parte contrária.",
    };
  }
  const claimedAmount = parsePositiveNumber(draft.claimedAmountText, 10_000);
  const currentOfferAmount = parsePositiveNumber(draft.currentOfferAmountText, 0);
  const feeParsed = Number(draft.attorneyFeesPercentText.replaceAll(",", "."));
  const attorneyFeesPercent =
    Number.isFinite(feeParsed) && feeParsed >= 0 ? Math.min(100, feeParsed) : 25;
  const installmentsParsed = Math.round(parsePositiveNumber(draft.installmentsCountText, 1));

  return {
    ok: true,
    values: {
      processId: draft.processId.trim().length > 0 ? draft.processId.trim() : undefined,
      clientId: draft.clientId.trim().length > 0 ? draft.clientId.trim() : undefined,
      clientName: draft.clientName.trim(),
      processNumber: fallbackText(draft.processNumber, "1009999-10.2026.8.26.0100"),
      opposingParty: draft.opposingParty.trim(),
      area: draft.area,
      status: draft.status,
      claimedAmount,
      currentOfferAmount,
      modality: draft.modality,
      mediatorOrChamber: fallbackText(draft.mediatorOrChamber, "CEJUSC Central (simulação)"),
      locationOrRoom: fallbackText(draft.locationOrRoom, "Sala Virtual 01"),
      nextHearingLabel: fallbackText(draft.nextHearingLabel, "Agenda a confirmar"),
      installmentsCount: installmentsParsed,
      paymentDueDate: fallbackText(draft.paymentDueDate, "A definir"),
      attorneyFeesPercent,
      responsible: fallbackText(draft.responsible, defaultResponsible),
      agreementSummary: fallbackText(
        draft.agreementSummary,
        "Negociação cadastrada em memória para acompanhamento demonstrativo.",
      ),
    },
  };
}
