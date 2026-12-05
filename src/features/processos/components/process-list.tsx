import { Clock3, Copy, Eye } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ProcessCards } from "@/features/processos/components/process-cards";
import {
  ProcessPriorityBadge,
  ProcessSecretBadge,
  ProcessStatusBadge,
} from "@/features/processos/components/process-status-badge";
import type { LegalProcess } from "@/features/processos/types";

export interface ProcessListProps {
  readonly processes: ReadonlyArray<LegalProcess>;
  readonly onSelectProcess: (process: LegalProcess) => void;
  readonly onCopyCnj: (cnjNumber: string) => void;
}

export function ProcessList({
  processes,
  onSelectProcess,
  onCopyCnj,
}: ProcessListProps): ReactElement {
  return (
    <>
      <div className="dashboard-card hidden overflow-x-auto lg:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-5 text-xs">Número CNJ / Assunto</TableHead>
              <TableHead className="text-xs">Cliente / Parte contrária</TableHead>
              <TableHead className="text-xs">Sistema / Grau</TableHead>
              <TableHead className="text-xs">Fase</TableHead>
              <TableHead className="text-xs">Status / Marcadores</TableHead>
              <TableHead className="text-xs">Prazos</TableHead>
              <TableHead className="pr-5 text-right text-xs">Ação</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {processes.map((process) => (
              <TableRow
                key={process.id}
                className="cursor-pointer"
                onClick={() => {
                  onSelectProcess(process);
                }}
              >
                <TableCell className="min-w-0 pl-5">
                  <div className="font-mono text-xs font-semibold tabular-nums whitespace-nowrap text-foreground">
                    {process.cnjNumber}
                  </div>
                  <div className="break-words text-[11px] text-muted-foreground">{process.subject}</div>
                </TableCell>
                <TableCell className="min-w-0">
                  <div className="break-words text-xs font-medium text-foreground">{process.clientName}</div>
                  <div className="break-words text-[11px] text-muted-foreground">vs {process.opposingParty}</div>
                </TableCell>
                <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                  {process.courtSystem} · {process.instance}
                </TableCell>
                <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                  {process.phase}
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <ProcessStatusBadge status={process.status} />
                    <ProcessPriorityBadge priority={process.priority} />
                    <ProcessSecretBadge secretJustice={process.secretJustice} />
                  </div>
                </TableCell>
                <TableCell className="tabular-nums whitespace-nowrap text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Clock3 size={13} />
                    {process.deadlines.length}
                  </span>
                </TableCell>
                <TableCell
                  className="pr-5 text-right"
                  onClick={(event) => {
                    event.stopPropagation();
                  }}
                >
                  <div className="flex items-center justify-end gap-1.5">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-label={`Copiar CNJ ${process.cnjNumber}`}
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
                      aria-label={`Abrir ficha do processo ${process.cnjNumber}`}
                      onClick={() => {
                        onSelectProcess(process);
                      }}
                    >
                      <Eye size={13} />
                      Abrir ficha
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ProcessCards
        processes={processes}
        onSelectProcess={onSelectProcess}
        onCopyCnj={onCopyCnj}
      />
    </>
  );
}
