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

export interface TriageAuditEntry {
  readonly id: string;
  readonly dateLabel: string;
  readonly actor: string;
  readonly action: string;
  readonly justification: string;
}

export interface TriageSuggestion {
  readonly suggestedResponsible: string;
  readonly suggestedNextAction: string;
  readonly suggestedNextFollowUp: string;
  readonly justification: string;
  readonly missingChecklist: ReadonlyArray<string>;
}

export interface DuplicateCandidate {
  readonly leadId: string;
  readonly leadName: string;
  readonly stage: CaptacaoEtapa;
  readonly subject: string;
  readonly responsible: string;
  readonly reasons: ReadonlyArray<string>;
}

export interface DuplicateLookupTarget {
  readonly id?: string | undefined;
  readonly officeId: DemoOfficeId;
  readonly name: string;
  readonly phone: string;
  readonly whatsapp?: string | undefined;
  readonly email?: string | undefined;
  readonly maskedDocument?: string | undefined;
}

export interface TriagePendingItem {
  readonly leadId: string;
  readonly leadName: string;
  readonly stage: CaptacaoEtapa;
  readonly urgency: CaptacaoUrgencia;
  readonly responsible: string;
  readonly pendingChecklistCount: number;
  readonly missingRecommendedCount: number;
  readonly duplicateCount: number;
  readonly summaryLabel: string;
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
  readonly convertedClientId?: string | undefined;
  readonly triageHistory?: ReadonlyArray<TriageAuditEntry> | undefined;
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
