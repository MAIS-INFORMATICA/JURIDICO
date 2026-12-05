import type {
  CaptacaoCanal,
  CaptacaoEtapa,
  CaptacaoFilters,
<<<<<<< HEAD
  CaptacaoHonorarioModelo,
  CaptacaoUrgencia,
=======
>>>>>>> feat/estrutura-e-telas-front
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

<<<<<<< HEAD
export const CAPTACAO_URGENCIAS: ReadonlyArray<CaptacaoUrgencia> = ["Alta", "Média", "Baixa"];

export const CAPTACAO_FEE_MODELS: ReadonlyArray<CaptacaoHonorarioModelo> = [
  "Êxito (%)",
  "Fixo",
  "Misto",
];

=======
>>>>>>> feat/estrutura-e-telas-front
export const DEFAULT_CAPTACAO_FILTERS: CaptacaoFilters = {
  query: "",
  area: "todas",
  channel: "todos",
  stage: "todas",
<<<<<<< HEAD
  urgency: "todas",
};

export const STAGE_BADGE_VARIANTS: Record<CaptacaoEtapa, "default" | "secondary" | "outline"> = {
  "Novo contato": "outline",
  Triagem: "secondary",
  Proposta: "default",
  Convertido: "secondary",
};

export const URGENCY_BADGE_VARIANTS: Record<
  CaptacaoUrgencia,
  "destructive" | "default" | "outline"
> = {
  Alta: "destructive",
  Média: "default",
  Baixa: "outline",
=======
>>>>>>> feat/estrutura-e-telas-front
};
