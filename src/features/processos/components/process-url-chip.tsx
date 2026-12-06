import { AlertTriangle, X } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";

export interface ProcessUrlChipProps {
  readonly clientFilterId: string | undefined;
  readonly clientName: string | undefined;
  readonly processId: string | undefined;
  readonly hasUnresolvedLink?: boolean | undefined;
  readonly onClear: () => void;
}

export function ProcessUrlChip({
  clientFilterId,
  clientName,
  processId,
  hasUnresolvedLink,
  onClear,
}: ProcessUrlChipProps): ReactElement | null {
  if (clientFilterId === undefined && processId === undefined) {
    return null;
  }

  const isMissingLink =
    hasUnresolvedLink === true || (clientFilterId !== undefined && clientName === undefined);

  if (isMissingLink) {
    return (
      <div
        role="alert"
        aria-label="Alerta de vínculo vindo da URL"
        className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-foreground"
      >
        <span className="flex min-w-0 items-center gap-2 break-words font-medium">
          <AlertTriangle size={14} className="shrink-0 text-amber-600 dark:text-amber-400" />
          Vínculo não encontrado no escritório ativo — selecione manualmente
        </span>
        <Button type="button" variant="outline" size="sm" className="w-full shrink-0 sm:w-auto" onClick={onClear}>
          <X size={13} />
          Limpar filtro da URL
        </Button>
      </div>
    );
  }

  const label =
    clientFilterId === undefined
      ? `Processo destacado pela URL: ${processId}`
      : `Filtro ativo por cliente: ${clientName}`;

  return (
    <div
      aria-label="Filtro vindo da URL"
      className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-xs"
    >
      <span className="min-w-0 break-words font-medium text-foreground">{label}</span>
      <Button type="button" variant="outline" size="sm" className="w-full shrink-0 sm:w-auto" onClick={onClear}>
        <X size={13} />
        Limpar filtro da URL
      </Button>
    </div>
  );
}
