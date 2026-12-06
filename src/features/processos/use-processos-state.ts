import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { INITIAL_CLIENTS, filterClientsByOffice, findClientById } from "@/features/clientes/fixtures";
import type { ClientProfile } from "@/features/clientes/types";
import { INITIAL_PROCESSES, filterProcessesByOffice, findProcessByKey } from "@/features/processos/fixtures";
import { exportProcessesCsvFile } from "@/features/processos/process-csv";
import { consolidateOfficeDeadlines, toggleDeadlineInProcesses } from "@/features/processos/process-deadline-helpers";
import { appendDeadlineToProcess, createProcessFromForm, updateProcessInList } from "@/features/processos/process-form-helpers";
import { EMPTY_PROCESS_FILTERS, buildProcessMetrics, matchesProcessFilters, resolveInitialOffice } from "@/features/processos/process-helpers";
import type { ConsolidatedDeadline, DeadlineAgendaFilter, LegalProcess, NewDeadlineInput, ProcessFilters, ProcessFormValues, ProcessViewMode } from "@/features/processos/types";
import type { MetricStripItem } from "@/features/shared/components/metric-strip";
import { getDemoOfficeById } from "@/features/shared/office-demo";
import type { DemoOffice, DemoOfficeId, ScreenViewState } from "@/features/shared/types";

export interface UseProcessosStateResult {
  readonly office: DemoOffice;
  readonly officeId: DemoOfficeId;
  readonly officeClients: ReadonlyArray<ClientProfile>;
  readonly filteredProcesses: ReadonlyArray<LegalProcess>;
  readonly consolidatedDeadlines: ReadonlyArray<ConsolidatedDeadline>;
  readonly selectedProcess: LegalProcess | undefined;
  readonly filteredClient: ClientProfile | undefined;
  readonly routeProcessKey: string | undefined;
  readonly hasUnresolvedRouteLink: boolean;
  readonly metrics: ReadonlyArray<MetricStripItem>;
  readonly viewState: ScreenViewState;
  readonly viewMode: ProcessViewMode;
  readonly agendaFilter: DeadlineAgendaFilter;
  readonly filters: ProcessFilters;
  readonly clientFilterId: string | undefined;
  readonly formOpen: boolean;
  readonly editingProcess: LegalProcess | undefined;
  readonly setViewState: (state: ScreenViewState) => void;
  readonly setViewMode: (mode: ProcessViewMode) => void;
  readonly setAgendaFilter: (filter: DeadlineAgendaFilter) => void;
  readonly setFilters: (filters: ProcessFilters) => void;
  readonly setSelectedProcessKey: (key: string | undefined) => void;
  readonly setFormOpen: (open: boolean) => void;
  readonly setEditingProcess: (process: LegalProcess | undefined) => void;
  readonly handleOfficeChange: (nextOffice: DemoOfficeId) => void;
  readonly handleClearRouteFilter: () => void;
  readonly handleSaveProcess: (values: ProcessFormValues) => void;
  readonly handleAddDeadline: (processId: string, input: NewDeadlineInput) => void;
  readonly handleToggleDeadline: (processId: string, deadlineId: string) => void;
  readonly handleExportCsv: () => void;
}

export function useProcessosState(
  initialClientId: string | undefined,
  initialProcessId: string | undefined,
  onClearRouteSearch: (() => void) | undefined,
  initialOfficeId?: DemoOfficeId,
): UseProcessosStateResult {
  const [processes, setProcesses] = useState<ReadonlyArray<LegalProcess>>(INITIAL_PROCESSES);
  const [officeId, setOfficeId] = useState<DemoOfficeId>(
    () => initialOfficeId ?? resolveInitialOffice(INITIAL_PROCESSES, initialClientId, initialProcessId),
  );
  const [viewState, setViewState] = useState<ScreenViewState>("normal");
  const [viewMode, setViewMode] = useState<ProcessViewMode>("processos");
  const [agendaFilter, setAgendaFilter] = useState<DeadlineAgendaFilter>("all");
  const [filters, setFilters] = useState<ProcessFilters>(EMPTY_PROCESS_FILTERS);
  const [clientFilterId, setClientFilterId] = useState<string | undefined>(initialClientId);
  const [routeProcessKey, setRouteProcessKey] = useState<string | undefined>(initialProcessId);
  const [selectedProcessKey, setSelectedProcessKey] = useState<string | undefined>(initialProcessId);
  const [formOpen, setFormOpen] = useState(false);
  const [editingProcess, setEditingProcess] = useState<LegalProcess | undefined>();
  const [deadlineSeed, setDeadlineSeed] = useState(1);

  useEffect(() => {
    setClientFilterId(initialClientId);
    setRouteProcessKey(initialProcessId);
    setSelectedProcessKey(initialProcessId);
    if (initialOfficeId !== undefined) {
      setOfficeId(initialOfficeId);
    } else if (initialClientId !== undefined || initialProcessId !== undefined) {
      setOfficeId(resolveInitialOffice(INITIAL_PROCESSES, initialClientId, initialProcessId));
    }
  }, [initialClientId, initialProcessId, initialOfficeId]);

  const office = getDemoOfficeById(officeId);
  const officeClients = useMemo(() => filterClientsByOffice(INITIAL_CLIENTS, officeId), [officeId]);
  const officeProcesses = useMemo(() => filterProcessesByOffice(processes, officeId), [processes, officeId]);
  const filteredProcesses = useMemo(() => officeProcesses.filter((item) => matchesProcessFilters(item, filters, clientFilterId)), [officeProcesses, filters, clientFilterId]);
  const consolidatedDeadlines = useMemo(() => consolidateOfficeDeadlines(officeProcesses), [officeProcesses]);
  const selectedProcess = selectedProcessKey === undefined ? undefined : findProcessByKey(officeProcesses, selectedProcessKey);
  const routeProcess = routeProcessKey === undefined ? undefined : findProcessByKey(officeProcesses, routeProcessKey);
  const filteredClient = clientFilterId === undefined ? undefined : findClientById(officeClients, clientFilterId);
  const hasUnresolvedRouteLink =
    (clientFilterId !== undefined && filteredClient === undefined) ||
    (routeProcessKey !== undefined && routeProcess === undefined);
  const metrics = useMemo(() => buildProcessMetrics(officeProcesses), [officeProcesses]);

  function handleOfficeChange(nextOffice: DemoOfficeId): void {
    setOfficeId(nextOffice);
    setClientFilterId(undefined);
    setRouteProcessKey(undefined);
    setSelectedProcessKey(undefined);
  }
  function handleClearRouteFilter(): void {
    setClientFilterId(undefined);
    setRouteProcessKey(undefined);
    setSelectedProcessKey(undefined);
    if (onClearRouteSearch !== undefined) {
      onClearRouteSearch();
    }
  }
  function handleSaveProcess(values: ProcessFormValues): void {
    if (editingProcess !== undefined) {
      setProcesses((current) => updateProcessInList(current, editingProcess.id, values));
      setSelectedProcessKey(editingProcess.id);
      setFormOpen(false);
      setEditingProcess(undefined);
      toast.success(`Processo ${values.cnjNumber} atualizado em memória.`);
      return;
    }
    const created = createProcessFromForm(values, officeId, processes.length + 1);
    setProcesses((current) => [created, ...current]);
    setFormOpen(false);
    setSelectedProcessKey(created.id);
    toast.success(`Processo ${created.cnjNumber} cadastrado em memória.`);
  }
  function handleAddDeadline(processId: string, input: NewDeadlineInput): void {
    setProcesses((current) => appendDeadlineToProcess(current, processId, input, deadlineSeed));
    setDeadlineSeed((current) => current + 1);
    toast.success(`Prazo "${input.type}" vinculado em memória.`);
  }
  function handleToggleDeadline(processId: string, deadlineId: string): void {
    const result = toggleDeadlineInProcesses(processes, processId, deadlineId);
    setProcesses(result.nextProcesses);
    if (result.toggledCompleted === true) {
      toast.success("Prazo marcado como cumprido em memória.");
    } else if (result.toggledCompleted === false) {
      toast.success("Prazo reaberto como pendente em memória.");
    }
  }
  function handleExportCsv(): void {
    exportProcessesCsvFile(filteredProcesses);
    toast.success(`Exportação CSV (fictício) gerada com ${filteredProcesses.length} processo(s).`);
  }

  return {
    office, officeId, officeClients, filteredProcesses, consolidatedDeadlines,
    selectedProcess, filteredClient, routeProcessKey, hasUnresolvedRouteLink,
    metrics, viewState, viewMode, agendaFilter, filters, clientFilterId, formOpen, editingProcess,
    setViewState, setViewMode, setAgendaFilter, setFilters, setSelectedProcessKey,
    setFormOpen, setEditingProcess, handleOfficeChange, handleClearRouteFilter,
    handleSaveProcess, handleAddDeadline, handleToggleDeadline, handleExportCsv,
  };
}
