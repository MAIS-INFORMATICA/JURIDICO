import { Copy } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import {
  ProcessPriorityBadge,
  ProcessSecretBadge,
  ProcessStatusBadge,
} from "@/features/processos/components/process-status-badge";
import type { LegalProcess } from "@/features/processos/types";

export interface ProcessCardsProps {
  readonly processes: ReadonlyArray<LegalProcess>;
  readonly onSelectProcess: (process: LegalProcess) => void;
  readonly onCopyCnj: (cnjNumber: string) => void;
}

export function ProcessCards({
  processes,
  onSelectProcess,
  onCopyCnj,
}: ProcessCardsProps): ReactElement {
  return (
    <div className="grid grid-cols-1 gap-3 lg:hidden">
      {processes.map((process) => (
        <article key={process.id} className="dashboard-card flex flex-col gap-3 p-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <p className="font-mono text-xs font-semibold tabular-nums break-all text-foreground">
                {process.cnjNumber}
              </p>
              <h2 className="mt-0.5 break-words text-sm font-semibold text-foreground">
                {process.clientName}
              </h2>
              <p className="break-words text-[11px] text-muted-foreground">
                {process.subject} · vs {process.opposingParty}
              </p>
            </div>
            <ProcessStatusBadge status={process.status} />
          </div>
          <div className="flex flex-wrap gap-1.5">
            <ProcessPriorityBadge priority={process.priority} />
            <ProcessSecretBadge secretJustice={process.secretJustice} />
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            <div className="min-w-0">
              <span className="block text-[10px] uppercase">Sistema / Grau</span>
              <span className="block break-words font-medium text-foreground">
                {process.courtSystem} · {process.instance}
              </span>
            </div>
            <div className="min-w-0">
              <span className="block text-[10px] uppercase">Fase</span>
              <span className="block break-words font-medium text-foreground">{process.phase}</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5">
            <span className="min-w-0 break-words text-[11px] tabular-nums text-muted-foreground">
              {process.deadlines.length} prazo(s) · {process.court}
            </span>
            <div className="flex w-full flex-wrap items-center justify-end gap-1.5 sm:w-auto">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="flex-1 sm:flex-initial"
                aria-label={`Copiar CNJ ${process.cnjNumber} no cartão`}
                onClick={() => {
                  onCopyCnj(process.cnjNumber);
                }}
              >
                <Copy size={13} />
                Copiar CNJ
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="flex-1 sm:flex-initial"
                onClick={() => {
                  onSelectProcess(process);
                }}
              >
                Abrir ficha
              </Button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
