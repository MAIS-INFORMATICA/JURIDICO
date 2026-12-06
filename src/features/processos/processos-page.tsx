import { Plus } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { ProcessContent } from "@/features/processos/components/process-content";
import { ProcessDetailSheet } from "@/features/processos/components/process-detail-sheet";
import { ProcessFiltersBar } from "@/features/processos/components/process-filters";
import { ProcessFormDialog } from "@/features/processos/components/process-form-dialog";
import { ProcessUrlChip } from "@/features/processos/components/process-url-chip";
import { ProcessViewToolbar } from "@/features/processos/components/process-view-toolbar";
import { copyCnjNumber } from "@/features/processos/process-clipboard";
import { EMPTY_PROCESS_FILTERS } from "@/features/processos/process-helpers";
import { useProcessosState } from "@/features/processos/use-processos-state";
import { DemoBanner } from "@/features/shared/components/demo-banner";
import { MetricStrip } from "@/features/shared/components/metric-strip";
import { PageHeader } from "@/features/shared/components/page-header";

import type { DemoOfficeId } from "@/features/shared/types";

export interface ProcessosPageProps {
  readonly initialClientId?: string | undefined;
  readonly initialProcessId?: string | undefined;
  readonly initialOfficeId?: DemoOfficeId | undefined;
  readonly onClearRouteSearch?: (() => void) | undefined;
}

export function ProcessosPage({
  initialClientId,
  initialProcessId,
  initialOfficeId,
  onClearRouteSearch,
}: ProcessosPageProps): ReactElement {
  const state = useProcessosState(
    initialClientId,
    initialProcessId,
    onClearRouteSearch,
    initialOfficeId,
  );

  return (
    <div className="pb-12">
      <PageHeader
        title="Processos"
        subtitle={`${state.office.name} · ${state.office.city} · Acervo demonstrativo`}
        actions={
          <Button
            type="button"
            className="w-full sm:w-auto"
            onClick={() => {
              state.setEditingProcess(undefined);
              state.setFormOpen(true);
            }}
          >
            <Plus size={15} />
            Novo processo
          </Button>
        }
      />
      <DemoBanner
        officeId={state.officeId}
        onOfficeChange={state.handleOfficeChange}
        viewState={state.viewState}
        onViewStateChange={state.setViewState}
      />
      <MetricStrip items={state.metrics} />
      <ProcessViewToolbar
        viewMode={state.viewMode}
        processCount={state.filteredProcesses.length}
        deadlineCount={state.consolidatedDeadlines.length}
        exportDisabled={state.viewState !== "normal" || state.filteredProcesses.length === 0}
        onViewModeChange={state.setViewMode}
        onExportCsv={state.handleExportCsv}
      />
      {state.viewMode === "processos" && (
        <>
          <ProcessUrlChip
            clientFilterId={state.clientFilterId}
            clientName={state.filteredClient?.name}
            processId={state.routeProcessKey}
            hasUnresolvedLink={state.hasUnresolvedRouteLink}
            onClear={state.handleClearRouteFilter}
          />
          <ProcessFiltersBar
            filters={state.filters}
            onFiltersChange={state.setFilters}
            onReset={() => {
              state.setFilters(EMPTY_PROCESS_FILTERS);
            }}
          />
        </>
      )}
      <ProcessContent
        viewState={state.viewState}
        viewMode={state.viewMode}
        processes={state.filteredProcesses}
        deadlines={state.consolidatedDeadlines}
        agendaFilter={state.agendaFilter}
        onAgendaFilterChange={state.setAgendaFilter}
        onResetViewState={() => {
          state.setViewState("normal");
        }}
        onClearAllFilters={() => {
          state.setFilters(EMPTY_PROCESS_FILTERS);
          state.handleClearRouteFilter();
        }}
        onSelectProcess={(process) => {
          state.setSelectedProcessKey(process.id);
        }}
        onOpenProcessById={(processId) => {
          state.setSelectedProcessKey(processId);
        }}
        onToggleDeadline={state.handleToggleDeadline}
        onCopyCnj={copyCnjNumber}
      />
      <ProcessDetailSheet
        process={state.selectedProcess}
        onClose={() => {
          state.setSelectedProcessKey(undefined);
        }}
        onEdit={(process) => {
          state.setEditingProcess(process);
          state.setFormOpen(true);
        }}
        onCopyCnj={copyCnjNumber}
        onAddDeadline={state.handleAddDeadline}
        onToggleDeadline={state.handleToggleDeadline}
      />
      <ProcessFormDialog
        open={state.formOpen}
        officeClients={state.officeClients}
        editingProcess={state.editingProcess}
        preferredClientId={state.clientFilterId}
        onOpenChange={state.setFormOpen}
        onSubmit={state.handleSaveProcess}
      />
    </div>
  );
}
