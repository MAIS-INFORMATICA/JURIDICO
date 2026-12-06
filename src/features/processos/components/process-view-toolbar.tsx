import { CalendarClock, Download, FolderKanban } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import type { ProcessViewMode } from "@/features/processos/types";

export interface ProcessViewToolbarProps {
  readonly viewMode: ProcessViewMode;
  readonly processCount: number;
  readonly deadlineCount: number;
  readonly exportDisabled: boolean;
  readonly onViewModeChange: (mode: ProcessViewMode) => void;
  readonly onExportCsv: () => void;
}

export function ProcessViewToolbar({
  viewMode,
  processCount,
  deadlineCount,
  exportDisabled,
  onViewModeChange,
  onExportCsv,
}: ProcessViewToolbarProps): ReactElement {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div
        role="group"
        aria-label="Alternar visualização de processos"
        className="flex w-full flex-wrap items-center gap-1.5 rounded-lg border border-border bg-card p-1 sm:inline-flex sm:w-auto"
      >
        <Button
          type="button"
          size="sm"
          variant={viewMode === "processos" ? "default" : "ghost"}
          aria-pressed={viewMode === "processos"}
          className="min-w-0 flex-auto gap-1.5 px-2.5 text-[11px] tabular-nums sm:flex-initial sm:gap-2 sm:px-3 sm:text-xs"
          onClick={() => {
            onViewModeChange("processos");
          }}
        >
          <FolderKanban size={14} />
          Processos ({processCount})
        </Button>
        <Button
          type="button"
          size="sm"
          variant={viewMode === "agenda" ? "default" : "ghost"}
          aria-pressed={viewMode === "agenda"}
          className="min-w-0 flex-auto gap-1.5 px-2.5 text-[11px] tabular-nums sm:flex-initial sm:gap-2 sm:px-3 sm:text-xs"
          onClick={() => {
            onViewModeChange("agenda");
          }}
        >
          <CalendarClock size={14} />
          Agenda de Prazos ({deadlineCount})
        </Button>
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="w-full sm:w-auto"
        disabled={exportDisabled}
        onClick={onExportCsv}
      >
        <Download size={14} />
        Exportar CSV (fictício)
      </Button>
    </div>
  );
}
