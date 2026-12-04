import { formatPrevBrl } from "@/features/analise-previdenciaria/types";
import type {
  BenefitSpecies,
  PrevAnalysis,
  PrevAnalysisStatus,
} from "@/features/analise-previdenciaria/types";
import type { MetricStripItem } from "@/features/shared/components/metric-strip";

export function filterPrevAnalyses(
  items: ReadonlyArray<PrevAnalysis>,
  search: string,
  speciesFilter: BenefitSpecies | "all",
  statusFilter: PrevAnalysisStatus | "all",
): ReadonlyArray<PrevAnalysis> {
  const query = search.trim().toLowerCase();
  return items.filter((item) => {
    const matchesQuery =
      query.length === 0 ||
      item.insuredName.toLowerCase().includes(query) ||
      item.species.toLowerCase().includes(query) ||
      item.protocolCode.toLowerCase().includes(query);
    const matchesSpecies = speciesFilter === "all" || item.species === speciesFilter;
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    return matchesQuery && matchesSpecies && matchesStatus;
  });
}

export function buildPrevMetrics(
  items: ReadonlyArray<PrevAnalysis>,
  officeName: string,
): ReadonlyArray<MetricStripItem> {
  const readyCount = items.filter((item) => item.status === "Apto à concessão").length;
  const pendingDocsCount = items.filter(
    (item) => item.status === "Pendência documental" || item.checklist.some((doc) => !doc.checked),
  ).length;
  const avgRmi =
    items.length > 0
      ? items.reduce((sum, item) => sum + item.estimatedRmiBrl, 0) / items.length
      : 0;
  return [
    { id: "prev-total", label: "Análises ativas", value: String(items.length), hint: officeName },
    {
      id: "prev-ready",
      label: "Aptos à concessão",
      value: String(readyCount),
      tone: "success",
      hint: "Critérios simulados atendidos",
    },
    {
      id: "prev-pending",
      label: "Pendências documentais",
      value: String(pendingDocsCount),
      tone: "danger",
      hint: "Itens abertos no checklist",
    },
    {
      id: "prev-rmi",
      label: "RMI estimada (média fictícia)",
      value: formatPrevBrl(avgRmi),
      tone: "gold",
      hint: "Projeção demonstrativa em memória",
    },
  ];
}

export interface PrevPageDerived {
  readonly filteredItems: ReadonlyArray<PrevAnalysis>;
  readonly metrics: ReadonlyArray<MetricStripItem>;
  readonly selectedAnalysis: PrevAnalysis | null;
  readonly hasActiveFilters: boolean;
}

export function derivePrevPageState(
  analyses: ReadonlyArray<PrevAnalysis>,
  officeId: string,
  officeName: string,
  search: string,
  speciesFilter: BenefitSpecies | "all",
  statusFilter: PrevAnalysisStatus | "all",
  selectedId: string | null,
): PrevPageDerived {
  const officeItems = analyses.filter((item) => item.officeId === officeId);
  const filteredItems = filterPrevAnalyses(officeItems, search, speciesFilter, statusFilter);
  const metrics = buildPrevMetrics(officeItems, officeName);
  const selectedAnalysis = officeItems.find((item) => item.id === selectedId) ?? null;
  const hasActiveFilters =
    search.trim().length > 0 || speciesFilter !== "all" || statusFilter !== "all";
  return { filteredItems, metrics, selectedAnalysis, hasActiveFilters };
}

export function toggleChecklistInList(
  items: ReadonlyArray<PrevAnalysis>,
  analysisId: string,
  docId: string,
): ReadonlyArray<PrevAnalysis> {
  return items.map((item) =>
    item.id === analysisId
      ? {
          ...item,
          checklist: item.checklist.map((doc) =>
            doc.id === docId ? { ...doc, checked: !doc.checked } : doc,
          ),
        }
      : item,
  );
}
