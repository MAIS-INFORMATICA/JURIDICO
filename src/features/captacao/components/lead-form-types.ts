import type {
  CaptacaoCanal,
  CaptacaoHonorarioModelo,
  CaptacaoUrgencia,
  LeadCaptacao,
  LeadFormValues,
} from "@/features/captacao/types";
import type { AreaJuridica } from "@/features/shared/types";

export interface LeadFormDraft {
  readonly name: string;
  readonly phone: string;
  readonly email: string;
  readonly whatsapp: string;
  readonly maskedDocument: string;
  readonly city: string;
  readonly subject: string;
  readonly summary: string;
  readonly area: AreaJuridica;
  readonly channel: CaptacaoCanal;
  readonly urgency: CaptacaoUrgencia;
  readonly referredBy: string;
  readonly responsible: string;
  readonly nextFollowUpLabel: string;
  readonly estimatedText: string;
  readonly feeModel: CaptacaoHonorarioModelo;
  readonly feeProposalNote: string;
}

export function buildLeadFormDraft(
  editingLead: LeadCaptacao | undefined,
  defaultResponsible: string,
  defaultArea: AreaJuridica,
): LeadFormDraft {
  if (editingLead !== undefined) {
    return {
      name: editingLead.name,
      phone: editingLead.phone,
      email: editingLead.email,
      whatsapp: editingLead.whatsapp,
      maskedDocument: editingLead.maskedDocument,
      city: editingLead.city,
      subject: editingLead.subject,
      summary: editingLead.summary,
      area: editingLead.area,
      channel: editingLead.channel,
      urgency: editingLead.urgency,
      referredBy: editingLead.referredBy,
      responsible: editingLead.responsible,
      nextFollowUpLabel: editingLead.nextFollowUpLabel,
      estimatedText: String(editingLead.estimatedValue),
      feeModel: editingLead.feeModel,
      feeProposalNote: editingLead.feeProposalNote,
    };
  }
  return {
    name: "",
    phone: "",
    email: "",
    whatsapp: "",
    maskedDocument: "",
    city: "",
    subject: "",
    summary: "",
    area: defaultArea,
    channel: "Indicação",
    urgency: "Média",
    referredBy: "",
    responsible: defaultResponsible,
    nextFollowUpLabel: "",
    estimatedText: "15000",
    feeModel: "Êxito (%)",
    feeProposalNote: "",
  };
}

function fallbackText(value: string, fallback: string): string {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

export function parseLeadFormDraft(
  draft: LeadFormDraft,
  defaultResponsible: string,
): { readonly ok: true; readonly values: LeadFormValues } | { readonly ok: false; readonly error: string } {
  if (draft.name.trim().length === 0 || draft.subject.trim().length === 0) {
    return { ok: false, error: "Informe ao menos o nome fictício e o assunto do caso." };
  }
  const parsedAmount = Number(draft.estimatedText.replaceAll(",", "."));
  const safeAmount = Number.isFinite(parsedAmount) && parsedAmount > 0 ? parsedAmount : 0;

  return {
    ok: true,
    values: {
      name: draft.name.trim(),
      phone: fallbackText(draft.phone, "(11) 99000-0000"),
      email: fallbackText(draft.email, "contato.ficticio@exemplo.test"),
      whatsapp: fallbackText(draft.whatsapp, "(11) 99000-0000 · Comercial"),
      maskedDocument: fallbackText(draft.maskedDocument, "***.000.000-**"),
      city: fallbackText(draft.city, "São Paulo/SP"),
      subject: draft.subject.trim(),
      summary: fallbackText(
        draft.summary,
        "Registro demonstrativo criado em memória para simulação de triagem.",
      ),
      area: draft.area,
      channel: draft.channel,
      urgency: draft.urgency,
      referredBy: fallbackText(draft.referredBy, "Cadastro direto em triagem"),
      responsible: fallbackText(draft.responsible, defaultResponsible),
      nextFollowUpLabel: fallbackText(draft.nextFollowUpLabel, "Em 48h · Triagem"),
      estimatedValue: safeAmount,
      feeModel: draft.feeModel,
      feeProposalNote: fallbackText(
        draft.feeProposalNote,
        "30% ao êxito sobre proveito econômico (simulação).",
      ),
    },
  };
}
