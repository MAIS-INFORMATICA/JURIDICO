import { FolderKanban } from "lucide-react";
import type { ReactElement } from "react";
<<<<<<< HEAD
import { ProcessAgendaView } from "@/features/processos/components/process-agenda-view";
import { ProcessList } from "@/features/processos/components/process-list";
import type {
  ConsolidatedDeadline,
  DeadlineAgendaFilter,
  LegalProcess,
  ProcessViewMode,
} from "@/features/processos/types";
=======
import { ProcessList } from "@/features/processos/components/process-list";
import type { LegalProcess } from "@/features/processos/types";
>>>>>>> feat/estrutura-e-telas-front
import { ScreenState } from "@/features/shared/components/screen-state";
import type { ScreenViewState } from "@/features/shared/types";

export interface ProcessContentProps {
  readonly viewState: ScreenViewState;
<<<<<<< HEAD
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
=======
  readonly processes: ReadonlyArray<LegalProcess>;
  readonly onResetViewState: () => void;
  readonly onClearAllFilters: () => void;
  readonly onSelectProcess: (process: LegalProcess) => void;
>>>>>>> feat/estrutura-e-telas-front
}

export function ProcessContent({
  viewState,
<<<<<<< HEAD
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
=======
  processes,
  onResetViewState,
  onClearAllFilters,
  onSelectProcess,
>>>>>>> feat/estrutura-e-telas-front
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
<<<<<<< HEAD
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
=======
>>>>>>> feat/estrutura-e-telas-front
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
<<<<<<< HEAD
  return (
    <ProcessList
      processes={processes}
      onSelectProcess={onSelectProcess}
      onCopyCnj={onCopyCnj}
    />
  );
=======
  return <ProcessList processes={processes} onSelectProcess={onSelectProcess} />;
>>>>>>> feat/estrutura-e-telas-front
}
