import type { AreaJuridica, DemoOfficeId } from "@/features/shared/types";

export type CaptacaoCanal =
  | "Indicação"
  | "Site institucional"
  | "Atendimento presencial"
  | "Parceria";

export type CaptacaoEtapa = "Novo contato" | "Triagem" | "Proposta" | "Convertido";

export type CaptacaoUrgencia = "Alta" | "Média" | "Baixa";

export type CaptacaoHonorarioModelo = "Êxito (%)" | "Fixo" | "Misto";

export type CaptacaoViewMode = "board" | "list";

export interface ChecklistEntry {
  readonly id: string;
  readonly label: string;
  readonly done: boolean;
}

export interface LeadNoteEntry {
  readonly id: string;
  readonly dateLabel: string;
  readonly author: string;
  readonly text: string;
}

export interface LeadCaptacao {
  readonly id: string;
  readonly officeId: DemoOfficeId;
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
  readonly stage: CaptacaoEtapa;
  readonly urgency: CaptacaoUrgencia;
  readonly referredBy: string;
  readonly estimatedValue: number;
  readonly createdAtLabel: string;
  readonly nextFollowUpLabel: string;
  readonly responsible: string;
  readonly feeModel: CaptacaoHonorarioModelo;
  readonly feeProposalNote: string;
  readonly checklist: ReadonlyArray<ChecklistEntry>;
  readonly notesHistory: ReadonlyArray<LeadNoteEntry>;
}

export interface CaptacaoFilters {
  readonly query: string;
  readonly area: AreaJuridica | "todas";
  readonly channel: CaptacaoCanal | "todos";
  readonly stage: CaptacaoEtapa | "todas";
  readonly urgency: CaptacaoUrgencia | "todas";
}

export interface LeadFormValues {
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
  readonly estimatedValue: number;
  readonly feeModel: CaptacaoHonorarioModelo;
  readonly feeProposalNote: string;
}

export type NewLeadInput = LeadFormValues;
