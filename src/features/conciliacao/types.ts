import type { AreaJuridica, DemoOfficeId } from "@/features/shared/types";

export type ConciliacaoStatus =
  | "Em negociação"
  | "Proposta enviada"
  | "Acordo homologado"
  | "Sem acordo";

<<<<<<< HEAD
export type ConciliacaoModalidade = "Presencial" | "Videoconferência" | "Extrajudicial";

=======
>>>>>>> feat/estrutura-e-telas-front
export type ProposalAuthor = "Escritório" | "Parte contrária" | "Conciliador";

export interface ProposalRound {
  readonly id: string;
  readonly dateLabel: string;
  readonly author: ProposalAuthor;
  readonly amount: number;
<<<<<<< HEAD
  readonly installmentCondition: string;
=======
>>>>>>> feat/estrutura-e-telas-front
  readonly notes: string;
  readonly resultingStatus: ConciliacaoStatus;
}

export interface AgreementRecord {
  readonly id: string;
  readonly officeId: DemoOfficeId;
  readonly clientName: string;
  readonly processNumber: string;
  readonly opposingParty: string;
  readonly area: AreaJuridica;
  readonly status: ConciliacaoStatus;
  readonly claimedAmount: number;
  readonly currentOfferAmount: number;
<<<<<<< HEAD
  readonly modality: ConciliacaoModalidade;
  readonly mediatorOrChamber: string;
  readonly locationOrRoom: string;
  readonly nextHearingLabel: string;
  readonly installmentsCount: number;
  readonly paymentDueDate: string;
  readonly attorneyFeesPercent: number;
  readonly responsible: string;
  readonly agreementSummary: string;
=======
  readonly nextHearingLabel: string;
>>>>>>> feat/estrutura-e-telas-front
  readonly history: ReadonlyArray<ProposalRound>;
}

export interface ConciliacaoFilters {
  readonly query: string;
  readonly area: AreaJuridica | "todas";
  readonly status: ConciliacaoStatus | "todos";
}

export interface NewProposalInput {
  readonly author: ProposalAuthor;
  readonly amount: number;
<<<<<<< HEAD
  readonly installmentCondition: string;
  readonly notes: string;
  readonly resultingStatus: ConciliacaoStatus;
}

export interface AgreementFormValues {
  readonly clientName: string;
  readonly processNumber: string;
  readonly opposingParty: string;
  readonly area: AreaJuridica;
  readonly status: ConciliacaoStatus;
  readonly claimedAmount: number;
  readonly currentOfferAmount: number;
  readonly modality: ConciliacaoModalidade;
  readonly mediatorOrChamber: string;
  readonly locationOrRoom: string;
  readonly nextHearingLabel: string;
  readonly installmentsCount: number;
  readonly paymentDueDate: string;
  readonly attorneyFeesPercent: number;
  readonly responsible: string;
  readonly agreementSummary: string;
}

export interface AgreementFinancialBreakdown {
  readonly recoveryPercent: number;
  readonly attorneyFeesAmount: number;
  readonly clientNetAmount: number;
}

export interface InstallmentSimulation {
  readonly installmentsCount: number;
  readonly attorneyFeesPercent: number;
  readonly monthlyInstallmentAmount: number;
  readonly attorneyFeesAmount: number;
  readonly clientNetAmount: number;
}
=======
  readonly notes: string;
  readonly resultingStatus: ConciliacaoStatus;
}
>>>>>>> feat/estrutura-e-telas-front
