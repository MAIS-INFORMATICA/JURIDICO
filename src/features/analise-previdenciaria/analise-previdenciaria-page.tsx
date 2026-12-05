<<<<<<< HEAD
import { Download, FileCheck2, Plus } from "lucide-react";
import type { ReactElement } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PrevFilters } from "@/features/analise-previdenciaria/components/prev-filters";
import { PrevList } from "@/features/analise-previdenciaria/components/prev-list";
import { PrevOverlays } from "@/features/analise-previdenciaria/components/prev-overlays";
import { exportPrevCsv } from "@/features/analise-previdenciaria/prev-export";
import { usePrevScreen } from "@/features/analise-previdenciaria/use-prev-screen";
=======
import { FileCheck2, Plus } from "lucide-react";
import type { ReactElement } from "react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { PrevDetailSheet } from "@/features/analise-previdenciaria/components/prev-detail-sheet";
import { PrevFilters } from "@/features/analise-previdenciaria/components/prev-filters";
import { PrevFormDialog } from "@/features/analise-previdenciaria/components/prev-form-dialog";
import { PrevList } from "@/features/analise-previdenciaria/components/prev-list";
import {
  INITIAL_PREV_ANALYSES,
  createSimulatedPrevAnalysis,
} from "@/features/analise-previdenciaria/fixtures";
import {
  derivePrevPageState,
  toggleChecklistInList,
} from "@/features/analise-previdenciaria/metrics";
import type {
  BenefitSpecies,
  PrevAnalysis,
  PrevAnalysisStatus,
} from "@/features/analise-previdenciaria/types";
>>>>>>> feat/estrutura-e-telas-front
import { DemoBanner } from "@/features/shared/components/demo-banner";
import { MetricStrip } from "@/features/shared/components/metric-strip";
import { PageHeader } from "@/features/shared/components/page-header";
import { ScreenState } from "@/features/shared/components/screen-state";
<<<<<<< HEAD

export function AnalisePrevidenciariaPage(): ReactElement {
  const screenState = usePrevScreen();

  function handleExportCsv(): void {
    const exported = exportPrevCsv(screenState.filteredItems);
    if (exported) {
      toast.success(
        `CSV fictício exportado (${screenState.filteredItems.length} análises filtradas).`,
      );
      return;
    }
    toast.error("Não foi possível exportar o CSV fictício.");
=======
import { DEFAULT_DEMO_OFFICE_ID, getDemoOfficeById } from "@/features/shared/office-demo";
import type { DemoOfficeId, ScreenViewState } from "@/features/shared/types";

export function AnalisePrevidenciariaPage(): ReactElement {
  const [officeId, setOfficeId] = useState<DemoOfficeId>(DEFAULT_DEMO_OFFICE_ID);
  const [viewState, setViewState] = useState<ScreenViewState>("normal");
  const [analyses, setAnalyses] = useState<ReadonlyArray<PrevAnalysis>>(INITIAL_PREV_ANALYSES);
  const [search, setSearch] = useState("");
  const [speciesFilter, setSpeciesFilter] = useState<BenefitSpecies | "all">("all");
  const [statusFilter, setStatusFilter] = useState<PrevAnalysisStatus | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const office = getDemoOfficeById(officeId);
  const { filteredItems, metrics, selectedAnalysis, hasActiveFilters } = useMemo(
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
    viewState === "normal" && filteredItems.length === 0 ? "empty" : viewState;

  function handleReset(): void {
    setSearch("");
    setSpeciesFilter("all");
    setStatusFilter("all");
    setViewState("normal");
>>>>>>> feat/estrutura-e-telas-front
  }

  return (
    <div>
      <PageHeader
        title="Análise Previdenciária"
        subtitle="Simulação visual de tempo de contribuição, checklist documental e regras em memória."
        actions={
<<<<<<< HEAD
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={screenState.filteredItems.length === 0}
              onClick={handleExportCsv}
            >
              <Download size={15} />
              Exportar CSV (fictício)
            </Button>
            <Button type="button" size="sm" onClick={screenState.openCreateForm}>
              <Plus size={15} />
              Nova análise
            </Button>
          </div>
        }
      />
      <DemoBanner
        officeId={screenState.officeId}
        onOfficeChange={screenState.changeOffice}
        viewState={screenState.viewState}
        onViewStateChange={screenState.setViewState}
      />
      <MetricStrip items={screenState.metrics} />
      <PrevFilters
        search={screenState.search}
        onSearchChange={screenState.setSearch}
        speciesFilter={screenState.speciesFilter}
        onSpeciesFilterChange={screenState.setSpeciesFilter}
        statusFilter={screenState.statusFilter}
        onStatusFilterChange={screenState.setStatusFilter}
        hasActiveFilters={screenState.hasActiveFilters}
        onClearFilters={screenState.resetFilters}
      />
      {screenState.resolvedState === "normal" ? (
        <PrevList
          items={screenState.filteredItems}
          onSelect={(item) => {
            screenState.selectAnalysis(item.id);
=======
          <Button
            type="button"
            size="sm"
            onClick={() => {
              setFormOpen(true);
            }}
          >
            <Plus size={15} />
            Nova análise
          </Button>
        }
      />
      <DemoBanner
        officeId={officeId}
        onOfficeChange={(nextOfficeId) => {
          setOfficeId(nextOfficeId);
          setSelectedId(null);
        }}
        viewState={viewState}
        onViewStateChange={setViewState}
      />
      <MetricStrip items={metrics} />
      <PrevFilters
        search={search}
        onSearchChange={setSearch}
        speciesFilter={speciesFilter}
        onSpeciesFilterChange={setSpeciesFilter}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={handleReset}
      />
      {resolvedState === "normal" ? (
        <PrevList
          items={filteredItems}
          onSelect={(item) => {
            setSelectedId(item.id);
>>>>>>> feat/estrutura-e-telas-front
          }}
        />
      ) : (
        <ScreenState
<<<<<<< HEAD
          state={screenState.resolvedState}
=======
          state={resolvedState}
>>>>>>> feat/estrutura-e-telas-front
          loadingLabel="Carregando análises previdenciárias fictícias..."
          emptyIcon={<FileCheck2 size={20} />}
          emptyTitle="Nenhuma análise previdenciária encontrada"
          emptyDescription="Ajuste os filtros aplicados ou cadastre uma nova simulação em memória local."
<<<<<<< HEAD
          emptyActionLabel={
            screenState.hasActiveFilters ? "Limpar filtros" : "Restaurar visualização"
          }
          onEmptyAction={screenState.resetFilters}
          onRetry={() => {
            screenState.setViewState("normal");
          }}
        />
      )}
      <PrevOverlays
        selectedAnalysis={screenState.selectedAnalysis}
        formOpen={screenState.formOpen}
        editingAnalysis={screenState.editingAnalysis}
        onCloseSheet={() => {
          screenState.selectAnalysis(null);
        }}
        onOpenEdit={screenState.openEditForm}
        onStatusChange={screenState.changeStatus}
        onToggleChecklistItem={screenState.toggleChecklistItem}
        onAddChecklistItem={screenState.addChecklistItem}
        onFormOpenChange={(open) => {
          screenState.setFormOpen(open);
          if (!open) {
            screenState.clearEditing();
          }
        }}
        onSubmitForm={screenState.savePrev}
=======
          emptyActionLabel={hasActiveFilters ? "Limpar filtros" : "Restaurar visualização"}
          onEmptyAction={handleReset}
          onRetry={() => {
            setViewState("normal");
          }}
        />
      )}
      <PrevDetailSheet
        analysis={selectedAnalysis}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedId(null);
          }
        }}
        onToggleChecklistItem={(id, docId) => {
          setAnalyses((prev) => toggleChecklistInList(prev, id, docId));
        }}
      />
      <PrevFormDialog
        open={formOpen}
        onOpenChange={setFormOpen}
        onSubmit={(input) => {
          const created = createSimulatedPrevAnalysis(officeId, input);
          setAnalyses((prev) => [created, ...prev]);
          setViewState("normal");
        }}
>>>>>>> feat/estrutura-e-telas-front
      />
    </div>
  );
}
