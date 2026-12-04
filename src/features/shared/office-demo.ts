import type { DemoOffice, DemoOfficeId, DemoRoleOption } from "@/features/shared/types";

export const DEMO_OFFICE_NOTICE =
  "Simulação visual de escritórios e papéis em memória, sem isolamento multi-tenant de produção ou persistência em servidor.";

export const DEMO_OFFICES: ReadonlyArray<DemoOffice> = [
  {
    id: "silva-associados",
    name: "Escritório Silva & Associados",
    city: "São Paulo · SP",
    oabSection: "OAB/SP (fictício)",
    primaryArea: "Direito bancário",
    description: "Atuação demonstrativa em contencioso bancário, revisional e contratos.",
  },
  {
    id: "nucleo-tocantins",
    name: "Núcleo Previdenciário Tocantins",
    city: "Palmas · TO",
    oabSection: "OAB/TO (fictício)",
    primaryArea: "Direito previdenciário",
    description: "Atuação demonstrativa em benefícios do INSS, perícias e planejamento.",
  },
];

export const DEMO_ROLES: ReadonlyArray<DemoRoleOption> = [
  {
    role: "Administrador",
    summary: "Visão gerencial demonstrativa de prazos, equipe e indicadores.",
  },
  {
    role: "Advogado",
    summary: "Visão operacional demonstrativa de processos, contratos e audiências.",
  },
  {
    role: "Estagiário",
    summary: "Visão assistida demonstrativa para conferência de prazos e triagem.",
  },
];

export const DEFAULT_DEMO_OFFICE_ID: DemoOfficeId = "silva-associados";

export function getDemoOfficeById(officeId: DemoOfficeId): DemoOffice {
  const matched = DEMO_OFFICES.find((office) => office.id === officeId);
  if (matched !== undefined) {
    return matched;
  }
  const fallback = DEMO_OFFICES[0];
  if (fallback === undefined) {
    throw new Error("Lista de escritórios demonstrativos não configurada.");
  }
  return fallback;
}
