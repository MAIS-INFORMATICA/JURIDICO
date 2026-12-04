import type {
  CaptacaoCanal,
  CaptacaoEtapa,
  CaptacaoFilters,
} from "@/features/captacao/types";
import type { AreaJuridica } from "@/features/shared/types";

export const CAPTACAO_AREAS: ReadonlyArray<AreaJuridica> = [
  "Direito bancário",
  "Direito previdenciário",
];

export const CAPTACAO_CANAIS: ReadonlyArray<CaptacaoCanal> = [
  "Indicação",
  "Site institucional",
  "Atendimento presencial",
  "Parceria",
];

export const CAPTACAO_ETAPAS: ReadonlyArray<CaptacaoEtapa> = [
  "Novo contato",
  "Triagem",
  "Proposta",
  "Convertido",
];

export const DEFAULT_CAPTACAO_FILTERS: CaptacaoFilters = {
  query: "",
  area: "todas",
  channel: "todos",
  stage: "todas",
};
