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
}

export function ProcessCards({ processes, onSelectProcess }: ProcessCardsProps): ReactElement {
  return (
    <div className="grid grid-cols-1 gap-3 md:hidden">
      {processes.map((process) => (
        <article key={process.id} className="dashboard-card flex flex-col gap-3 p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold text-foreground">
                {process.cnjNumber}
              </p>
              <h2 className="mt-0.5 text-sm font-semibold text-foreground">
                {process.clientName}
              </h2>
              <p className="text-[11px] text-muted-foreground">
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
            <div>
              <span className="block text-[10px] uppercase">Sistema / Grau</span>
              <span className="font-medium text-foreground">
                {process.courtSystem} · {process.instance}
              </span>
            </div>
            <div>
              <span className="block text-[10px] uppercase">Fase</span>
              <span className="font-medium text-foreground">{process.phase}</span>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-border pt-2.5">
            <span className="text-[11px] text-muted-foreground">
              {process.deadlines.length} prazo(s) · {process.court}
            </span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                onSelectProcess(process);
              }}
            >
              Abrir ficha
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}
