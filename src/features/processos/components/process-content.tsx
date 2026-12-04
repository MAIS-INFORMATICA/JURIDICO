import { FolderKanban } from "lucide-react";
import type { ReactElement } from "react";
import { ProcessList } from "@/features/processos/components/process-list";
import type { LegalProcess } from "@/features/processos/types";
import { ScreenState } from "@/features/shared/components/screen-state";
import type { ScreenViewState } from "@/features/shared/types";

export interface ProcessContentProps {
  readonly viewState: ScreenViewState;
  readonly processes: ReadonlyArray<LegalProcess>;
  readonly onResetViewState: () => void;
  readonly onClearAllFilters: () => void;
  readonly onSelectProcess: (process: LegalProcess) => void;
}

export function ProcessContent({
  viewState,
  processes,
  onResetViewState,
  onClearAllFilters,
  onSelectProcess,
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
  return <ProcessList processes={processes} onSelectProcess={onSelectProcess} />;
}
