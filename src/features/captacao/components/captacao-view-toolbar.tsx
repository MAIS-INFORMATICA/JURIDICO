import { LayoutGrid, List } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import type { CaptacaoViewMode } from "@/features/captacao/types";

export interface CaptacaoViewToolbarProps {
  readonly viewMode: CaptacaoViewMode;
  readonly visibleCount: number;
  readonly onViewModeChange: (mode: CaptacaoViewMode) => void;
}

export function CaptacaoViewToolbar({
  viewMode,
  visibleCount,
  onViewModeChange,
}: CaptacaoViewToolbarProps): ReactElement {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <p className="min-w-0 text-xs text-muted-foreground">
        {visibleCount === 1
          ? "1 captação exibida com os filtros atuais"
          : `${visibleCount} captações exibidas com os filtros atuais`}
      </p>
      <div
        role="group"
        aria-label="Alternar modo de visualização"
        className="inline-flex w-full items-center gap-1 rounded-md border border-border bg-background p-0.5 sm:w-auto"
      >
        <Button
          type="button"
          size="sm"
          variant={viewMode === "board" ? "secondary" : "ghost"}
          aria-pressed={viewMode === "board"}
          className="h-7 min-w-0 flex-1 px-2.5 text-xs sm:flex-initial"
          onClick={() => {
            onViewModeChange("board");
          }}
        >
          <LayoutGrid size={13} />
          Quadro
        </Button>
        <Button
          type="button"
          size="sm"
          variant={viewMode === "list" ? "secondary" : "ghost"}
          aria-pressed={viewMode === "list"}
          className="h-7 min-w-0 flex-1 px-2.5 text-xs sm:flex-initial"
          onClick={() => {
            onViewModeChange("list");
          }}
        >
          <List size={13} />
          Lista
        </Button>
      </div>
    </div>
  );
}
