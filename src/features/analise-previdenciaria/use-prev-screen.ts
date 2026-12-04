import { useMemo, useState } from "react";
import {
  INITIAL_PREV_ANALYSES,
  createSimulatedPrevAnalysis,
} from "@/features/analise-previdenciaria/fixtures";
import {
  addChecklistDocInList,
  derivePrevPageState,
  toggleChecklistInList,
  updatePrevInList,
  updatePrevStatusInList,
} from "@/features/analise-previdenciaria/metrics";
import type {
  BenefitSpecies,
  NewChecklistDocInput,
  NewPrevAnalysisInput,
  PrevAnalysis,
  PrevAnalysisStatus,
} from "@/features/analise-previdenciaria/types";
import type { MetricStripItem } from "@/features/shared/components/metric-strip";
import { DEFAULT_DEMO_OFFICE_ID, getDemoOfficeById } from "@/features/shared/office-demo";
import type { DemoOfficeId, ScreenViewState } from "@/features/shared/types";

export interface PrevScreenController {
  readonly officeId: DemoOfficeId;
  readonly viewState: ScreenViewState;
  readonly resolvedState: ScreenViewState;
  readonly search: string;
  readonly speciesFilter: BenefitSpecies | "all";
  readonly statusFilter: PrevAnalysisStatus | "all";
  readonly filteredItems: ReadonlyArray<PrevAnalysis>;
  readonly metrics: ReadonlyArray<MetricStripItem>;
  readonly selectedAnalysis: PrevAnalysis | null;
  readonly hasActiveFilters: boolean;
  readonly formOpen: boolean;
  readonly editingAnalysis: PrevAnalysis | null;
  readonly changeOffice: (nextOfficeId: DemoOfficeId) => void;
  readonly setViewState: (value: ScreenViewState) => void;
  readonly setSearch: (value: string) => void;
  readonly setSpeciesFilter: (value: BenefitSpecies | "all") => void;
  readonly setStatusFilter: (value: PrevAnalysisStatus | "all") => void;
  readonly selectAnalysis: (id: string | null) => void;
  readonly openCreateForm: () => void;
  readonly openEditForm: (analysis: PrevAnalysis) => void;
  readonly setFormOpen: (open: boolean) => void;
  readonly clearEditing: () => void;
  readonly resetFilters: () => void;
  readonly savePrev: (input: NewPrevAnalysisInput) => void;
  readonly changeStatus: (id: string, status: PrevAnalysisStatus) => void;
  readonly toggleChecklistItem: (id: string, docId: string) => void;
  readonly addChecklistItem: (id: string, doc: NewChecklistDocInput) => void;
}

export function usePrevScreen(): PrevScreenController {
  const [officeId, setOfficeId] = useState<DemoOfficeId>(DEFAULT_DEMO_OFFICE_ID);
  const [viewState, setViewState] = useState<ScreenViewState>("normal");
  const [analyses, setAnalyses] = useState<ReadonlyArray<PrevAnalysis>>(INITIAL_PREV_ANALYSES);
  const [search, setSearch] = useState("");
  const [speciesFilter, setSpeciesFilter] = useState<BenefitSpecies | "all">("all");
  const [statusFilter, setStatusFilter] = useState<PrevAnalysisStatus | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingAnalysis, setEditingAnalysis] = useState<PrevAnalysis | null>(null);

  const office = getDemoOfficeById(officeId);
  const derived = useMemo(
    () =>
      derivePrevPageState(
        analyses,
        officeId,
        office.name,
        search,
        speciesFilter,
        statusFilter,
        selectedId,
      ),
    [analyses, officeId, office.name, search, speciesFilter, statusFilter, selectedId],
  );
  const resolvedState: ScreenViewState =
    viewState === "normal" && derived.filteredItems.length === 0 ? "empty" : viewState;

  return {
    officeId,
    viewState,
    resolvedState,
    search,
    speciesFilter,
    statusFilter,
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
    setSpeciesFilter,
    setStatusFilter,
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
      setSpeciesFilter("all");
      setStatusFilter("all");
      setViewState("normal");
    },
    savePrev: (input) => {
      if (editingAnalysis !== null) {
        setAnalyses((prev) => updatePrevInList(prev, editingAnalysis.id, input));
        setEditingAnalysis(null);
        return;
      }
      setAnalyses((prev) => [createSimulatedPrevAnalysis(officeId, input), ...prev]);
      setViewState("normal");
    },
    changeStatus: (id, status) => {
      setAnalyses((prev) => updatePrevStatusInList(prev, id, status));
    },
    toggleChecklistItem: (id, docId) => {
      setAnalyses((prev) => toggleChecklistInList(prev, id, docId));
    },
    addChecklistItem: (id, doc) => {
      setAnalyses((prev) => addChecklistDocInList(prev, id, doc));
    },
  };
}
