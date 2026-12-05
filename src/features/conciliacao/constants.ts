import type {
  ConciliacaoFilters,
  ConciliacaoModalidade,
  ConciliacaoStatus,
  ProposalAuthor,
} from "@/features/conciliacao/types";
import type { AreaJuridica } from "@/features/shared/types";

export const CONCILIACAO_AREAS: ReadonlyArray<AreaJuridica> = [
  "Direito bancário",
  "Direito previdenciário",
];

export const CONCILIACAO_STATUSES: ReadonlyArray<ConciliacaoStatus> = [
  "Em negociação",
  "Proposta enviada",
  "Acordo homologado",
  "Sem acordo",
];

export const CONCILIACAO_MODALIDADES: ReadonlyArray<ConciliacaoModalidade> = [
  "Presencial",
  "Videoconferência",
  "Extrajudicial",
];

export const PROPOSAL_AUTHORS: ReadonlyArray<ProposalAuthor> = [
  "Escritório",
  "Parte contrária",
  "Conciliador",
];

export const DEFAULT_CONCILIACAO_FILTERS: ConciliacaoFilters = {
  query: "",
  area: "todas",
  status: "todos",
};
