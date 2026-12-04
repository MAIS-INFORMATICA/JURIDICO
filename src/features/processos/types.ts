import type { AreaJuridica, DemoOfficeId } from "@/features/shared/types";

export type ProcessStatus =
  | "Em andamento"
  | "Concluso"
  | "Suspenso"
  | "Sentenciado"
  | "Finalizado";

export type ProcessPhase = "Inicial" | "Instrução" | "Perícia" | "Recursal" | "Execução";

export interface LinkedDeadline {
  readonly id: string;
  readonly type: string;
  readonly dateLabel: string;
  readonly time: string;
  readonly description: string;
  readonly fatal: boolean;
}

export interface LegalProcess {
  readonly id: string;
  readonly officeId: DemoOfficeId;
  readonly cnjNumber: string;
  readonly clientId: string;
  readonly clientName: string;
  readonly area: AreaJuridica;
  readonly subject: string;
  readonly court: string;
  readonly phase: ProcessPhase;
  readonly status: ProcessStatus;
  readonly responsible: string;
  readonly updatedAt: string;
  readonly deadlines: ReadonlyArray<LinkedDeadline>;
  readonly syntheticDocumentTitle: string;
  readonly syntheticDocumentPreview: string;
}

export interface ProcessFilters {
  readonly search: string;
  readonly area: "all" | AreaJuridica;
  readonly phase: "all" | ProcessPhase;
  readonly status: "all" | ProcessStatus;
}

export interface ProcessFormValues {
  readonly cnjNumber: string;
  readonly clientId: string;
  readonly clientName: string;
  readonly area: AreaJuridica;
  readonly subject: string;
  readonly court: string;
  readonly phase: ProcessPhase;
  readonly status: ProcessStatus;
  readonly responsible: string;
}
