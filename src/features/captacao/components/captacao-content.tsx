import type { ReactElement } from "react";
import { CaptacaoViewToolbar } from "@/features/captacao/components/captacao-view-toolbar";
import { LeadBoard } from "@/features/captacao/components/lead-board";
import { LeadCompactTable } from "@/features/captacao/components/lead-compact-table";
import type { CaptacaoViewMode, LeadCaptacao } from "@/features/captacao/types";
import { ScreenState } from "@/features/shared/components/screen-state";
import type { ScreenViewState } from "@/features/shared/types";

export interface CaptacaoContentProps {
  readonly viewMode: CaptacaoViewMode;
  readonly viewState: ScreenViewState;
  readonly leads: ReadonlyArray<LeadCaptacao>;
  readonly onViewModeChange: (mode: CaptacaoViewMode) => void;
  readonly onSelectLead: (lead: LeadCaptacao) => void;
  readonly onAdvanceStage: (leadId: string) => void;
  readonly onEmptyAction: () => void;
  readonly onRetry: () => void;
}

export function CaptacaoContent({
  viewMode,
  viewState,
  leads,
  onViewModeChange,
  onSelectLead,
  onAdvanceStage,
  onEmptyAction,
  onRetry,
}: CaptacaoContentProps): ReactElement {
  const effectiveState: ScreenViewState =
    viewState === "normal" && leads.length === 0 ? "empty" : viewState;

  return (
    <div className="space-y-3">
      <CaptacaoViewToolbar
        viewMode={viewMode}
        visibleCount={leads.length}
        onViewModeChange={onViewModeChange}
      />
      {effectiveState === "normal" ? (
        viewMode === "list" ? (
          <LeadCompactTable
            leads={leads}
            onSelectLead={onSelectLead}
            onAdvanceStage={onAdvanceStage}
          />
        ) : (
          <LeadBoard
            leads={leads}
            onSelectLead={onSelectLead}
            onAdvanceStage={onAdvanceStage}
          />
        )
      ) : (
        <ScreenState
          state={effectiveState}
          emptyTitle="Nenhuma captação encontrada"
          emptyDescription="Nenhum lead fictício corresponde aos filtros atuais neste escritório demonstrativo."
          emptyActionLabel="Limpar filtros"
          onEmptyAction={onEmptyAction}
          onRetry={onRetry}
        />
      )}
    </div>
  );
}
