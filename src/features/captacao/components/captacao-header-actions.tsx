import { Download, UserRoundPlus } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";

export interface CaptacaoHeaderActionsProps {
  readonly canExport: boolean;
  readonly onExportCsv: () => void;
  readonly onNewLead: () => void;
}

export function CaptacaoHeaderActions({
  canExport,
  onExportCsv,
  onNewLead,
}: CaptacaoHeaderActionsProps): ReactElement {
  return (
    <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
      <Button
        type="button"
        variant="outline"
        size="sm"
        className="w-full sm:w-auto"
        disabled={!canExport}
        onClick={onExportCsv}
      >
        <Download size={15} />
        Exportar CSV (fictício)
      </Button>
      <Button type="button" size="sm" className="w-full sm:w-auto" onClick={onNewLead}>
        <UserRoundPlus size={15} />
        Nova captação
      </Button>
    </div>
  );
}
