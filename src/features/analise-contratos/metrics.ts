import {
  addContractClauseToAnalysis,
  applyContractEdit,
} from "@/features/analise-contratos/fixtures";
import { formatContractBrl, formatMonthlyRate } from "@/features/analise-contratos/types";
import type {
  ContractAnalysis,
  ContractModality,
  ContractRisk,
  NewContractClauseInput,
  NewContractSimulationInput,
} from "@/features/analise-contratos/types";
import type { MetricStripItem } from "@/features/shared/components/metric-strip";

export function filterContractAnalyses(
  items: ReadonlyArray<ContractAnalysis>,
  search: string,
  riskFilter: ContractRisk | "all",
  modalityFilter: ContractModality | "all",
): ReadonlyArray<ContractAnalysis> {
  const query = search.trim().toLowerCase();
  return items.filter((item) => {
    const matchesQuery =
      query.length === 0 ||
      item.clientName.toLowerCase().includes(query) ||
      item.bankName.toLowerCase().includes(query) ||
      item.contractCode.toLowerCase().includes(query);
    const matchesRisk = riskFilter === "all" || item.risk === riskFilter;
    const matchesModality = modalityFilter === "all" || item.modality === modalityFilter;
    return matchesQuery && matchesRisk && matchesModality;
  });
}

export function buildContractMetrics(
  items: ReadonlyArray<ContractAnalysis>,
  officeName: string,
): ReadonlyArray<MetricStripItem> {
  const highRiskCount = items.filter((item) => item.risk === "Alto").length;
  const totalPotential = items.reduce((sum, item) => sum + item.revisionPotentialBrl, 0);
  const avgRate =
    items.length > 0
      ? items.reduce((sum, item) => sum + item.appliedMonthlyRate, 0) / items.length
      : 0;
  return [
    { id: "ctr-total", label: "Contratos analisados", value: String(items.length), hint: officeName },
    {
      id: "ctr-risk",
      label: "Risco alto",
      value: String(highRiskCount),
      tone: "danger",
      hint: "Prioridade revisional fictícia",
    },
    {
      id: "ctr-potential",
      label: "Potencial revisional fictício",
      value: formatContractBrl(totalPotential),
      tone: "gold",
      hint: "Soma simulada em memória",
    },
    {
      id: "ctr-avg-rate",
      label: "Média de taxa apontada",
      value: formatMonthlyRate(avgRate),
      hint: "Comparativo demonstrativo",
    },
  ];
}

export interface ContractPageDerived {
  readonly filteredItems: ReadonlyArray<ContractAnalysis>;
  readonly metrics: ReadonlyArray<MetricStripItem>;
  readonly selectedAnalysis: ContractAnalysis | null;
  readonly hasActiveFilters: boolean;
}

export function deriveContractPageState(
  analyses: ReadonlyArray<ContractAnalysis>,
  officeId: string,
  officeName: string,
  search: string,
  riskFilter: ContractRisk | "all",
  modalityFilter: ContractModality | "all",
  selectedId: string | null,
): ContractPageDerived {
  const officeItems = analyses.filter((item) => item.officeId === officeId);
  const filteredItems = filterContractAnalyses(officeItems, search, riskFilter, modalityFilter);
  const metrics = buildContractMetrics(officeItems, officeName);
  const selectedAnalysis = officeItems.find((item) => item.id === selectedId) ?? null;
  const hasActiveFilters =
    search.trim().length > 0 || riskFilter !== "all" || modalityFilter !== "all";
  return { filteredItems, metrics, selectedAnalysis, hasActiveFilters };
}

export function updateContractInList(
  items: ReadonlyArray<ContractAnalysis>,
  analysisId: string,
  input: NewContractSimulationInput,
): ReadonlyArray<ContractAnalysis> {
  return items.map((item) => (item.id === analysisId ? applyContractEdit(item, input) : item));
}

export function appendClauseInList(
  items: ReadonlyArray<ContractAnalysis>,
  analysisId: string,
  clause: NewContractClauseInput,
): ReadonlyArray<ContractAnalysis> {
  return items.map((item) =>
    item.id === analysisId ? addContractClauseToAnalysis(item, clause) : item,
  );
}
