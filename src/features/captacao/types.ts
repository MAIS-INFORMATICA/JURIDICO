import type { AreaJuridica, DemoOfficeId } from "@/features/shared/types";

export type CaptacaoCanal =
  | "Indicação"
  | "Site institucional"
  | "Atendimento presencial"
  | "Parceria";

export type CaptacaoEtapa = "Novo contato" | "Triagem" | "Proposta" | "Convertido";

export interface ChecklistEntry {
  readonly id: string;
  readonly label: string;
  readonly done: boolean;
}

export interface LeadCaptacao {
  readonly id: string;
  readonly officeId: DemoOfficeId;
  readonly name: string;
  readonly phone: string;
  readonly subject: string;
  readonly summary: string;
  readonly area: AreaJuridica;
  readonly channel: CaptacaoCanal;
  readonly stage: CaptacaoEtapa;
  readonly estimatedValue: number;
  readonly createdAtLabel: string;
  readonly responsible: string;
  readonly checklist: ReadonlyArray<ChecklistEntry>;
}

export interface CaptacaoFilters {
  readonly query: string;
  readonly area: AreaJuridica | "todas";
  readonly channel: CaptacaoCanal | "todos";
  readonly stage: CaptacaoEtapa | "todas";
}

export interface NewLeadInput {
  readonly name: string;
  readonly phone: string;
  readonly subject: string;
  readonly summary: string;
  readonly area: AreaJuridica;
  readonly channel: CaptacaoCanal;
  readonly estimatedValue: number;
}
