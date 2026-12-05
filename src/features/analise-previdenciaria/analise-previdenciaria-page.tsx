import { Download, FileCheck2, Plus } from "lucide-react";
import type { ReactElement } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PrevFilters } from "@/features/analise-previdenciaria/components/prev-filters";
import { PrevList } from "@/features/analise-previdenciaria/components/prev-list";
import { PrevOverlays } from "@/features/analise-previdenciaria/components/prev-overlays";
import { exportPrevCsv } from "@/features/analise-previdenciaria/prev-export";
import { usePrevScreen } from "@/features/analise-previdenciaria/use-prev-screen";
import { DemoBanner } from "@/features/shared/components/demo-banner";
import { MetricStrip } from "@/features/shared/components/metric-strip";
import { PageHeader } from "@/features/shared/components/page-header";
import { ScreenState } from "@/features/shared/components/screen-state";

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
  }

  return (
    <div className="min-w-0">
      <PageHeader
        title="Análise Previdenciária"
        subtitle="Simulação visual de tempo de contribuição, checklist documental e regras em memória."
        actions={
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full sm:w-auto"
              disabled={screenState.filteredItems.length === 0}
              onClick={handleExportCsv}
            >
              <Download size={15} />
              Exportar CSV (fictício)
            </Button>
            <Button
              type="button"
              size="sm"
              className="w-full sm:w-auto"
              onClick={screenState.openCreateForm}
            >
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
          }}
        />
      ) : (
        <ScreenState
          state={screenState.resolvedState}
          loadingLabel="Carregando análises previdenciárias fictícias..."
          emptyIcon={<FileCheck2 size={20} />}
          emptyTitle="Nenhuma análise previdenciária encontrada"
          emptyDescription="Ajuste os filtros aplicados ou cadastre uma nova simulação em memória local."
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
      />
    </div>
  );
}
