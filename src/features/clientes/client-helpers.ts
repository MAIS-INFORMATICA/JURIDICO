import type { ClientFilters, ClientFormValues, ClientProfile } from "@/features/clientes/types";
import type { MetricStripItem } from "@/features/shared/components/metric-strip";
import type { DemoOfficeId } from "@/features/shared/types";

export const EMPTY_CLIENT_FILTERS: ClientFilters = {
  search: "",
  area: "all",
  status: "all",
};

export function createClientFromForm(
  values: ClientFormValues,
  officeId: DemoOfficeId,
  indexSeed: number,
): ClientProfile {
  return {
    ...values,
    id: `cli-local-${indexSeed}`,
    officeId,
    linkedProcesses: [],
  };
}

export function matchesClientFilters(client: ClientProfile, filters: ClientFilters): boolean {
  if (filters.area !== "all" && client.area !== filters.area) {
    return false;
  }
  if (filters.status !== "all" && client.status !== filters.status) {
    return false;
  }
  const term = filters.search.trim().toLocaleLowerCase("pt-BR");
  if (term.length === 0) {
    return true;
  }
  const haystack = `${client.name} ${client.maskedDocument} ${client.city} ${client.responsible}`
    .toLocaleLowerCase("pt-BR");
  return haystack.includes(term);
}

export function buildClientMetrics(clients: ReadonlyArray<ClientProfile>): Array<MetricStripItem> {
  const activeCount = clients.filter((client) => client.status === "Ativo").length;
  const triageCount = clients.filter((client) => client.status === "Em triagem").length;
  const bankingCount = clients.filter((client) => client.area === "Direito bancário").length;
  const socialCount = clients.filter((client) => client.area === "Direito previdenciário").length;
  return [
    { id: "total", label: "Clientes na carteira", value: String(clients.length), hint: "Cadastro fictício" },
    { id: "active", label: "Ativos", value: String(activeCount), tone: "success" },
    { id: "triage", label: "Em triagem", value: String(triageCount), tone: "gold" },
    { id: "areas", label: "Bancário / Previdenciário", value: `${bankingCount} / ${socialCount}`, hint: "Por área" },
  ];
}
