import { INITIAL_CLIENTS } from "@/features/clientes/fixtures";
import type { LegalProcess, ProcessFilters } from "@/features/processos/types";
import type { MetricStripItem } from "@/features/shared/components/metric-strip";
import { DEFAULT_DEMO_OFFICE_ID } from "@/features/shared/office-demo";
import type { DemoOfficeId } from "@/features/shared/types";

export const EMPTY_PROCESS_FILTERS: ProcessFilters = {
  search: "",
  area: "all",
  phase: "all",
  status: "all",
  priority: "all",
  courtSystem: "all",
};

export function matchesProcessFilters(
  process: LegalProcess,
  filters: ProcessFilters,
  clientFilterId: string | undefined,
): boolean {
  if (clientFilterId !== undefined && process.clientId !== clientFilterId) {
    return false;
  }
  if (filters.area !== "all" && process.area !== filters.area) {
    return false;
  }
  if (filters.phase !== "all" && process.phase !== filters.phase) {
    return false;
  }
  if (filters.status !== "all" && process.status !== filters.status) {
    return false;
  }
  if (filters.priority !== "all" && process.priority !== filters.priority) {
    return false;
  }
  if (filters.courtSystem !== "all" && process.courtSystem !== filters.courtSystem) {
    return false;
  }
  const term = filters.search.trim().toLocaleLowerCase("pt-BR");
  if (term.length === 0) {
    return true;
  }
  const haystack = `${process.cnjNumber} ${process.clientName} ${process.opposingParty} ${process.subject} ${process.proceduralClass} ${process.court}`
    .toLocaleLowerCase("pt-BR");
  return haystack.includes(term);
}

export function buildProcessMetrics(processes: ReadonlyArray<LegalProcess>): Array<MetricStripItem> {
  const activeCount = processes.filter((item) => item.status === "Em andamento").length;
  const fatalPending = processes.reduce(
    (sum, item) =>
      sum +
      item.deadlines.filter((deadline) => deadline.fatal && deadline.completed !== true).length,
    0,
  );
  const completedCount = processes.reduce(
    (sum, item) => sum + item.deadlines.filter((deadline) => deadline.completed === true).length,
    0,
  );
  const closedCount = processes.filter(
    (item) => item.status === "Sentenciado" || item.status === "Finalizado",
  ).length;
  return [
    { id: "total", label: "Processos no acervo", value: String(processes.length), hint: "Base 100% fictícia" },
    { id: "active", label: "Em andamento", value: String(activeCount), tone: "success" },
    {
      id: "deadlines",
      label: "Prazos fatais pendentes",
      value: String(fatalPending),
      hint: `${completedCount} prazo(s) cumprido(s)`,
      tone: "danger",
    },
    { id: "closed", label: "Sentenciados / Finalizados", value: String(closedCount), tone: "gold" },
  ];
}

export function resolveInitialOffice(
  processes: ReadonlyArray<LegalProcess>,
  clientId: string | undefined,
  processKey: string | undefined,
): DemoOfficeId {
  if (processKey !== undefined) {
    const found = processes.find((item) => item.id === processKey || item.cnjNumber === processKey);
    if (found !== undefined) {
      return found.officeId;
    }
  }
  if (clientId !== undefined) {
    const client = INITIAL_CLIENTS.find((item) => item.id === clientId);
    if (client !== undefined) {
      return client.officeId;
    }
  }
  return DEFAULT_DEMO_OFFICE_ID;
}
