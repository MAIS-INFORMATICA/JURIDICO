import { Download, FileSearch, Plus } from "lucide-react";
import type { ReactElement } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ContractFilters } from "@/features/analise-contratos/components/contract-filters";
import { ContractList } from "@/features/analise-contratos/components/contract-list";
import { ContractOverlays } from "@/features/analise-contratos/components/contract-overlays";
import { exportContractsCsv } from "@/features/analise-contratos/contract-export";
import { useContractScreen } from "@/features/analise-contratos/use-contract-screen";
import { DemoBanner } from "@/features/shared/components/demo-banner";
import { MetricStrip } from "@/features/shared/components/metric-strip";
import { PageHeader } from "@/features/shared/components/page-header";
import { ScreenState } from "@/features/shared/components/screen-state";

export function AnaliseContratosPage(): ReactElement {
  const screenState = useContractScreen();

  function handleExportCsv(): void {
    const exported = exportContractsCsv(screenState.filteredItems);
    if (exported) {
      toast.success(
        `CSV fictício exportado (${screenState.filteredItems.length} contratos filtrados).`,
      );
      return;
    }
    toast.error("Não foi possível exportar o CSV fictício.");
  }

  return (
    <div className="min-w-0">
      <PageHeader
        title="Análise de Contratos"
        subtitle="Simulação visual de revisão bancária e sinalização de cláusulas em memória local."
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
              Nova simulação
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
      <ContractFilters
        search={screenState.search}
        onSearchChange={screenState.setSearch}
        riskFilter={screenState.riskFilter}
        onRiskFilterChange={screenState.setRiskFilter}
        modalityFilter={screenState.modalityFilter}
        onModalityFilterChange={screenState.setModalityFilter}
        hasActiveFilters={screenState.hasActiveFilters}
        onClearFilters={screenState.resetFilters}
      />
      {screenState.resolvedState === "normal" ? (
        <ContractList
          items={screenState.filteredItems}
          onSelect={(item) => {
            screenState.selectAnalysis(item.id);
          }}
        />
      ) : (
        <ScreenState
          state={screenState.resolvedState}
          loadingLabel="Carregando simulações contratuais fictícias..."
          emptyIcon={<FileSearch size={20} />}
          emptyTitle="Nenhuma análise contratual encontrada"
          emptyDescription="Ajuste os filtros aplicados ou registre uma nova simulação fictícia em memória."
          emptyActionLabel={
            screenState.hasActiveFilters ? "Limpar filtros" : "Restaurar visualização"
          }
          onEmptyAction={screenState.resetFilters}
          onRetry={() => {
            screenState.setViewState("normal");
          }}
        />
      )}
      <ContractOverlays
        selectedAnalysis={screenState.selectedAnalysis}
        formOpen={screenState.formOpen}
        editingAnalysis={screenState.editingAnalysis}
        onCloseSheet={() => {
          screenState.selectAnalysis(null);
        }}
        onOpenEdit={screenState.openEditForm}
        onAddClause={screenState.addClause}
        onFormOpenChange={(open) => {
          screenState.setFormOpen(open);
          if (!open) {
            screenState.clearEditing();
          }
        }}
        onSubmitForm={screenState.saveContract}
      />
    </div>
  );
}
