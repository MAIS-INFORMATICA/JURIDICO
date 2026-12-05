import { FolderKanban } from "lucide-react";
import type { ReactElement } from "react";
import { ProcessAgendaView } from "@/features/processos/components/process-agenda-view";
import { ProcessList } from "@/features/processos/components/process-list";
import type {
  ConsolidatedDeadline,
  DeadlineAgendaFilter,
  LegalProcess,
  ProcessViewMode,
} from "@/features/processos/types";
import { ScreenState } from "@/features/shared/components/screen-state";
import type { ScreenViewState } from "@/features/shared/types";

export interface ProcessContentProps {
  readonly viewState: ScreenViewState;
  readonly viewMode: ProcessViewMode;
  readonly processes: ReadonlyArray<LegalProcess>;
  readonly deadlines: ReadonlyArray<ConsolidatedDeadline>;
  readonly agendaFilter: DeadlineAgendaFilter;
  readonly onAgendaFilterChange: (filter: DeadlineAgendaFilter) => void;
  readonly onResetViewState: () => void;
  readonly onClearAllFilters: () => void;
  readonly onSelectProcess: (process: LegalProcess) => void;
  readonly onOpenProcessById: (processId: string) => void;
  readonly onToggleDeadline: (processId: string, deadlineId: string) => void;
  readonly onCopyCnj: (cnjNumber: string) => void;
}

export function ProcessContent({
  viewState,
  viewMode,
  processes,
  deadlines,
  agendaFilter,
  onAgendaFilterChange,
  onResetViewState,
  onClearAllFilters,
  onSelectProcess,
  onOpenProcessById,
  onToggleDeadline,
  onCopyCnj,
}: ProcessContentProps): ReactElement {
  if (viewState !== "normal") {
    return (
      <ScreenState
        state={viewState}
        emptyActionLabel="Voltar para visão normal"
        onEmptyAction={onResetViewState}
        onRetry={onResetViewState}
      />
    );
  }
  if (viewMode === "agenda") {
    return (
      <ProcessAgendaView
        deadlines={deadlines}
        filter={agendaFilter}
        onFilterChange={onAgendaFilterChange}
        onToggleDeadline={onToggleDeadline}
        onOpenProcess={onOpenProcessById}
        onCopyCnj={onCopyCnj}
      />
    );
  }
  if (processes.length === 0) {
    return (
      <ScreenState
        state="empty"
        emptyIcon={<FolderKanban size={20} />}
        emptyTitle="Nenhum processo encontrado para os filtros aplicados"
        emptyDescription="Limpe a busca, os seletores ou o filtro de cliente para visualizar o acervo fictício."
        emptyActionLabel="Limpar filtros"
        onEmptyAction={onClearAllFilters}
      />
    );
  }
  return (
    <ProcessList
      processes={processes}
      onSelectProcess={onSelectProcess}
      onCopyCnj={onCopyCnj}
    />
  );
}
