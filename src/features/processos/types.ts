import type { AreaJuridica, DemoOfficeId } from "@/features/shared/types";

export type ProcessStatus =
  | "Em andamento"
  | "Concluso"
  | "Suspenso"
  | "Sentenciado"
  | "Finalizado";

export type ProcessPhase = "Inicial" | "Instrução" | "Perícia" | "Recursal" | "Execução";

<<<<<<< HEAD
export type CourtSystem = "PJe" | "e-SAJ" | "eproc" | "Projudi";

export type ProcessInstance = "1º Grau" | "2º Grau" | "Superior";

export type ProcessPriority = "Normal" | "Idoso (60+)" | "Doença grave" | "Urgente / Liminar";

=======
>>>>>>> feat/estrutura-e-telas-front
export interface LinkedDeadline {
  readonly id: string;
  readonly type: string;
  readonly dateLabel: string;
  readonly time: string;
  readonly description: string;
  readonly fatal: boolean;
<<<<<<< HEAD
  readonly completed?: boolean | undefined;
}

export type ProcessViewMode = "processos" | "agenda";

export type DeadlineAgendaFilter = "all" | "fatal" | "pending" | "completed";

export interface ConsolidatedDeadline {
  readonly processId: string;
  readonly cnjNumber: string;
  readonly clientName: string;
  readonly subject: string;
  readonly responsible: string;
  readonly deadline: LinkedDeadline;
}

export interface NewDeadlineInput {
  readonly type: string;
  readonly dateLabel: string;
  readonly time: string;
  readonly description: string;
  readonly fatal: boolean;
}

export interface NewDeadlineInput {
  readonly type: string;
  readonly dateLabel: string;
  readonly time: string;
  readonly description: string;
  readonly fatal: boolean;
=======
>>>>>>> feat/estrutura-e-telas-front
}

export interface LegalProcess {
  readonly id: string;
  readonly officeId: DemoOfficeId;
  readonly cnjNumber: string;
  readonly clientId: string;
  readonly clientName: string;
<<<<<<< HEAD
  readonly opposingParty: string;
  readonly area: AreaJuridica;
  readonly subject: string;
  readonly proceduralClass: string;
  readonly court: string;
  readonly courtSystem: CourtSystem;
  readonly instance: ProcessInstance;
  readonly caseValueBrl: number;
  readonly distributionDate: string;
  readonly priority: ProcessPriority;
  readonly secretJustice: boolean;
  readonly lastMovement: string;
=======
  readonly area: AreaJuridica;
  readonly subject: string;
  readonly court: string;
>>>>>>> feat/estrutura-e-telas-front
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
<<<<<<< HEAD
  readonly priority: "all" | ProcessPriority;
  readonly courtSystem: "all" | CourtSystem;
=======
>>>>>>> feat/estrutura-e-telas-front
}

export interface ProcessFormValues {
  readonly cnjNumber: string;
  readonly clientId: string;
  readonly clientName: string;
<<<<<<< HEAD
  readonly opposingParty: string;
  readonly area: AreaJuridica;
  readonly subject: string;
  readonly proceduralClass: string;
  readonly court: string;
  readonly courtSystem: CourtSystem;
  readonly instance: ProcessInstance;
  readonly caseValueBrl: number;
  readonly distributionDate: string;
  readonly priority: ProcessPriority;
  readonly secretJustice: boolean;
  readonly lastMovement: string;
=======
  readonly area: AreaJuridica;
  readonly subject: string;
  readonly court: string;
>>>>>>> feat/estrutura-e-telas-front
  readonly phase: ProcessPhase;
  readonly status: ProcessStatus;
  readonly responsible: string;
}
