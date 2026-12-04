import type { AreaJuridica, DemoOfficeId } from "@/features/shared/types";

export type ConciliacaoStatus =
  | "Em negociação"
  | "Proposta enviada"
  | "Acordo homologado"
  | "Sem acordo";

export type ProposalAuthor = "Escritório" | "Parte contrária" | "Conciliador";

export interface ProposalRound {
  readonly id: string;
  readonly dateLabel: string;
  readonly author: ProposalAuthor;
  readonly amount: number;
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
  readonly nextHearingLabel: string;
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
  readonly notes: string;
  readonly resultingStatus: ConciliacaoStatus;
}
