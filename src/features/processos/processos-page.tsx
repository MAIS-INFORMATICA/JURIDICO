import { Plus } from "lucide-react";
<<<<<<< HEAD
import type { ReactElement } from "react";
=======
import { useEffect, useMemo, useState } from "react";
import type { ReactElement } from "react";
import { INITIAL_CLIENTS, filterClientsByOffice, findClientById } from "@/features/clientes/fixtures";
>>>>>>> feat/estrutura-e-telas-front
import { Button } from "@/components/ui/button";
import { ProcessContent } from "@/features/processos/components/process-content";
import { ProcessDetailSheet } from "@/features/processos/components/process-detail-sheet";
import { ProcessFiltersBar } from "@/features/processos/components/process-filters";
import { ProcessFormDialog } from "@/features/processos/components/process-form-dialog";
import { ProcessUrlChip } from "@/features/processos/components/process-url-chip";
<<<<<<< HEAD
import { ProcessViewToolbar } from "@/features/processos/components/process-view-toolbar";
import { copyCnjNumber } from "@/features/processos/process-clipboard";
import { EMPTY_PROCESS_FILTERS } from "@/features/processos/process-helpers";
import { useProcessosState } from "@/features/processos/use-processos-state";
import { DemoBanner } from "@/features/shared/components/demo-banner";
import { MetricStrip } from "@/features/shared/components/metric-strip";
import { PageHeader } from "@/features/shared/components/page-header";
=======
import {
  INITIAL_PROCESSES,
  filterProcessesByOffice,
  findProcessByKey,
} from "@/features/processos/fixtures";
import {
  EMPTY_PROCESS_FILTERS,
  buildProcessMetrics,
  createProcessFromForm,
  matchesProcessFilters,
  resolveInitialOffice,
} from "@/features/processos/process-helpers";
import type { LegalProcess, ProcessFilters, ProcessFormValues } from "@/features/processos/types";
import { DemoBanner } from "@/features/shared/components/demo-banner";
import { MetricStrip } from "@/features/shared/components/metric-strip";
import { PageHeader } from "@/features/shared/components/page-header";
import { getDemoOfficeById } from "@/features/shared/office-demo";
import type { DemoOfficeId, ScreenViewState } from "@/features/shared/types";
>>>>>>> feat/estrutura-e-telas-front

export interface ProcessosPageProps {
  readonly initialClientId?: string | undefined;
  readonly initialProcessId?: string | undefined;
  readonly onClearRouteSearch?: (() => void) | undefined;
}

export function ProcessosPage({
  initialClientId,
  initialProcessId,
  onClearRouteSearch,
}: ProcessosPageProps): ReactElement {
<<<<<<< HEAD
  const state = useProcessosState(initialClientId, initialProcessId, onClearRouteSearch);
=======
  const [processes, setProcesses] = useState<ReadonlyArray<LegalProcess>>(INITIAL_PROCESSES);
  const [officeId, setOfficeId] = useState<DemoOfficeId>(() =>
    resolveInitialOffice(INITIAL_PROCESSES, initialClientId, initialProcessId),
  );
  const [viewState, setViewState] = useState<ScreenViewState>("normal");
  const [filters, setFilters] = useState<ProcessFilters>(EMPTY_PROCESS_FILTERS);
  const [clientFilterId, setClientFilterId] = useState<string | undefined>(initialClientId);
  const [selectedProcessKey, setSelectedProcessKey] = useState<string | undefined>(
    initialProcessId,
  );
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    setClientFilterId(initialClientId);
    setSelectedProcessKey(initialProcessId);
    if (initialClientId !== undefined || initialProcessId !== undefined) {
      setOfficeId(resolveInitialOffice(processes, initialClientId, initialProcessId));
    }
  }, [initialClientId, initialProcessId, processes]);

  const office = getDemoOfficeById(officeId);
  const officeClients = useMemo(() => filterClientsByOffice(INITIAL_CLIENTS, officeId), [officeId]);
  const officeProcesses = useMemo(() => filterProcessesByOffice(processes, officeId), [processes, officeId]);
  const filteredProcesses = useMemo(
    () => officeProcesses.filter((item) => matchesProcessFilters(item, filters, clientFilterId)),
    [officeProcesses, filters, clientFilterId],
  );
  const selectedProcess =
    selectedProcessKey === undefined ? undefined : findProcessByKey(officeProcesses, selectedProcessKey);
  const filteredClient =
    clientFilterId === undefined ? undefined : findClientById(INITIAL_CLIENTS, clientFilterId);
  const metrics = useMemo(() => buildProcessMetrics(officeProcesses), [officeProcesses]);

  function handleClearRouteFilter(): void {
    setClientFilterId(undefined);
    setSelectedProcessKey(undefined);
    if (onClearRouteSearch !== undefined) {
      onClearRouteSearch();
    }
  }

  function handleCreateProcess(values: ProcessFormValues): void {
    const created = createProcessFromForm(values, officeId, processes.length + 1);
    setProcesses((current) => [created, ...current]);
    setFormOpen(false);
    setSelectedProcessKey(created.id);
  }
>>>>>>> feat/estrutura-e-telas-front

  return (
    <div className="pb-12">
      <PageHeader
        title="Processos"
<<<<<<< HEAD
        subtitle={`${state.office.name} · ${state.office.city} · Acervo demonstrativo`}
        actions={
          <Button
            type="button"
            onClick={() => {
              state.setEditingProcess(undefined);
              state.setFormOpen(true);
            }}
          >
=======
        subtitle={`${office.name} · ${office.city} · Acervo demonstrativo`}
        actions={
          <Button type="button" onClick={() => { setFormOpen(true); }}>
>>>>>>> feat/estrutura-e-telas-front
            <Plus size={15} />
            Novo processo
          </Button>
        }
      />
      <DemoBanner
<<<<<<< HEAD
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
            processId={initialProcessId}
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
        onOpenChange={state.setFormOpen}
        onSubmit={state.handleSaveProcess}
=======
        officeId={officeId}
        onOfficeChange={(nextOffice) => {
          setOfficeId(nextOffice);
          setClientFilterId(undefined);
          setSelectedProcessKey(undefined);
        }}
        viewState={viewState}
        onViewStateChange={setViewState}
      />
      <MetricStrip items={metrics} />
      <ProcessUrlChip
        clientFilterId={clientFilterId}
        clientName={filteredClient?.name}
        processId={initialProcessId}
        onClear={handleClearRouteFilter}
      />
      <ProcessFiltersBar
        filters={filters}
        onFiltersChange={setFilters}
        onReset={() => { setFilters(EMPTY_PROCESS_FILTERS); }}
      />
      <ProcessContent
        viewState={viewState}
        processes={filteredProcesses}
        onResetViewState={() => { setViewState("normal"); }}
        onClearAllFilters={() => {
          setFilters(EMPTY_PROCESS_FILTERS);
          handleClearRouteFilter();
        }}
        onSelectProcess={(process) => { setSelectedProcessKey(process.id); }}
      />
      <ProcessDetailSheet
        process={selectedProcess}
        onClose={() => { setSelectedProcessKey(undefined); }}
      />
      <ProcessFormDialog
        open={formOpen}
        officeClients={officeClients}
        onOpenChange={setFormOpen}
        onSubmit={handleCreateProcess}
>>>>>>> feat/estrutura-e-telas-front
      />
    </div>
  );
}
