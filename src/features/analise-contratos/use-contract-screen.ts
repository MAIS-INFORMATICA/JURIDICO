import { useMemo, useState } from "react";
import {
  INITIAL_CONTRACT_ANALYSES,
  createSimulatedContractAnalysis,
} from "@/features/analise-contratos/fixtures";
import {
  appendClauseInList,
  deriveContractPageState,
  updateContractInList,
} from "@/features/analise-contratos/metrics";
import type {
  ContractAnalysis,
  ContractModality,
  ContractRisk,
  NewContractClauseInput,
  NewContractSimulationInput,
} from "@/features/analise-contratos/types";
import type { MetricStripItem } from "@/features/shared/components/metric-strip";
import { DEFAULT_DEMO_OFFICE_ID, getDemoOfficeById } from "@/features/shared/office-demo";
import type { DemoOfficeId, ScreenViewState } from "@/features/shared/types";

export interface ContractScreenController {
  readonly officeId: DemoOfficeId;
  readonly viewState: ScreenViewState;
  readonly resolvedState: ScreenViewState;
  readonly search: string;
  readonly riskFilter: ContractRisk | "all";
  readonly modalityFilter: ContractModality | "all";
  readonly filteredItems: ReadonlyArray<ContractAnalysis>;
  readonly metrics: ReadonlyArray<MetricStripItem>;
  readonly selectedAnalysis: ContractAnalysis | null;
  readonly hasActiveFilters: boolean;
  readonly formOpen: boolean;
  readonly editingAnalysis: ContractAnalysis | null;
  readonly changeOffice: (nextOfficeId: DemoOfficeId) => void;
  readonly setViewState: (value: ScreenViewState) => void;
  readonly setSearch: (value: string) => void;
  readonly setRiskFilter: (value: ContractRisk | "all") => void;
  readonly setModalityFilter: (value: ContractModality | "all") => void;
  readonly selectAnalysis: (id: string | null) => void;
  readonly openCreateForm: () => void;
  readonly openEditForm: (analysis: ContractAnalysis) => void;
  readonly setFormOpen: (open: boolean) => void;
  readonly clearEditing: () => void;
  readonly resetFilters: () => void;
  readonly saveContract: (input: NewContractSimulationInput) => void;
  readonly addClause: (analysisId: string, clause: NewContractClauseInput) => void;
}

export function useContractScreen(): ContractScreenController {
  const [officeId, setOfficeId] = useState<DemoOfficeId>(DEFAULT_DEMO_OFFICE_ID);
  const [viewState, setViewState] = useState<ScreenViewState>("normal");
  const [analyses, setAnalyses] =
    useState<ReadonlyArray<ContractAnalysis>>(INITIAL_CONTRACT_ANALYSES);
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState<ContractRisk | "all">("all");
  const [modalityFilter, setModalityFilter] = useState<ContractModality | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingAnalysis, setEditingAnalysis] = useState<ContractAnalysis | null>(null);

  const office = getDemoOfficeById(officeId);
  const derived = useMemo(
    () =>
      deriveContractPageState(
        analyses,
        officeId,
        office.name,
        search,
        riskFilter,
        modalityFilter,
        selectedId,
      ),
    [analyses, officeId, office.name, search, riskFilter, modalityFilter, selectedId],
  );
  const resolvedState: ScreenViewState =
    viewState === "normal" && derived.filteredItems.length === 0 ? "empty" : viewState;

  return {
    officeId,
    viewState,
    resolvedState,
    search,
    riskFilter,
    modalityFilter,
    filteredItems: derived.filteredItems,
    metrics: derived.metrics,
    selectedAnalysis: derived.selectedAnalysis,
    hasActiveFilters: derived.hasActiveFilters,
    formOpen,
    editingAnalysis,
    changeOffice: (nextOfficeId) => {
      setOfficeId(nextOfficeId);
      setSelectedId(null);
    },
    setViewState,
    setSearch,
    setRiskFilter,
    setModalityFilter,
    selectAnalysis: setSelectedId,
    openCreateForm: () => {
      setEditingAnalysis(null);
      setFormOpen(true);
    },
    openEditForm: (analysis) => {
      setEditingAnalysis(analysis);
      setFormOpen(true);
    },
    setFormOpen,
    clearEditing: () => {
      setEditingAnalysis(null);
    },
    resetFilters: () => {
      setSearch("");
      setRiskFilter("all");
      setModalityFilter("all");
      setViewState("normal");
    },
    saveContract: (input) => {
      if (editingAnalysis !== null) {
        setAnalyses((prev) => updateContractInList(prev, editingAnalysis.id, input));
        setEditingAnalysis(null);
        return;
      }
      setAnalyses((prev) => [createSimulatedContractAnalysis(officeId, input), ...prev]);
      setViewState("normal");
    },
    addClause: (analysisId, clause) => {
      setAnalyses((prev) => appendClauseInList(prev, analysisId, clause));
    },
  };
}
