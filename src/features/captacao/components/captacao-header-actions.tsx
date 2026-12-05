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
    <>
      <Button type="button" variant="outline" size="sm" disabled={!canExport} onClick={onExportCsv}>
        <Download size={15} />
        Exportar CSV (fictício)
      </Button>
      <Button type="button" size="sm" onClick={onNewLead}>
        <UserRoundPlus size={15} />
        Nova captação
      </Button>
    </>
  );
}
