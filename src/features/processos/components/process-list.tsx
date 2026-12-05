<<<<<<< HEAD
import { Clock3, Copy, Eye } from "lucide-react";
=======
import { Clock3, Eye } from "lucide-react";
>>>>>>> feat/estrutura-e-telas-front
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
<<<<<<< HEAD
import { ProcessCards } from "@/features/processos/components/process-cards";
import {
  ProcessPriorityBadge,
  ProcessSecretBadge,
  ProcessStatusBadge,
} from "@/features/processos/components/process-status-badge";
=======
import { ProcessStatusBadge } from "@/features/processos/components/process-status-badge";
>>>>>>> feat/estrutura-e-telas-front
import type { LegalProcess } from "@/features/processos/types";

export interface ProcessListProps {
  readonly processes: ReadonlyArray<LegalProcess>;
  readonly onSelectProcess: (process: LegalProcess) => void;
<<<<<<< HEAD
  readonly onCopyCnj: (cnjNumber: string) => void;
}

export function ProcessList({
  processes,
  onSelectProcess,
  onCopyCnj,
}: ProcessListProps): ReactElement {
=======
}

export function ProcessList({ processes, onSelectProcess }: ProcessListProps): ReactElement {
>>>>>>> feat/estrutura-e-telas-front
  return (
    <>
      <div className="dashboard-card hidden overflow-hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-5 text-xs">Número CNJ / Assunto</TableHead>
<<<<<<< HEAD
              <TableHead className="text-xs">Cliente / Parte contrária</TableHead>
              <TableHead className="text-xs">Sistema / Grau</TableHead>
              <TableHead className="text-xs">Fase</TableHead>
              <TableHead className="text-xs">Status / Marcadores</TableHead>
=======
              <TableHead className="text-xs">Cliente</TableHead>
              <TableHead className="text-xs">Área</TableHead>
              <TableHead className="text-xs">Fase</TableHead>
              <TableHead className="text-xs">Status</TableHead>
>>>>>>> feat/estrutura-e-telas-front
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
                <TableCell className="pl-5">
                  <div className="font-mono text-xs font-semibold text-foreground">
                    {process.cnjNumber}
                  </div>
                  <div className="text-[11px] text-muted-foreground">{process.subject}</div>
                </TableCell>
<<<<<<< HEAD
                <TableCell>
                  <div className="text-xs font-medium text-foreground">{process.clientName}</div>
                  <div className="text-[11px] text-muted-foreground">vs {process.opposingParty}</div>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {process.courtSystem} · {process.instance}
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">{process.phase}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <ProcessStatusBadge status={process.status} />
                    <ProcessPriorityBadge priority={process.priority} />
                    <ProcessSecretBadge secretJustice={process.secretJustice} />
                  </div>
=======
                <TableCell className="text-xs font-medium">{process.clientName}</TableCell>
                <TableCell className="text-xs">{process.area}</TableCell>
                <TableCell className="text-xs text-muted-foreground">{process.phase}</TableCell>
                <TableCell>
                  <ProcessStatusBadge status={process.status} />
>>>>>>> feat/estrutura-e-telas-front
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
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
<<<<<<< HEAD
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
=======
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
>>>>>>> feat/estrutura-e-telas-front
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

<<<<<<< HEAD
      <ProcessCards
        processes={processes}
        onSelectProcess={onSelectProcess}
        onCopyCnj={onCopyCnj}
      />
=======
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
                <p className="text-[11px] text-muted-foreground">{process.subject}</p>
              </div>
              <ProcessStatusBadge status={process.status} />
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
              <div>
                <span className="block text-[10px] uppercase">Área</span>
                <span className="font-medium text-foreground">{process.area}</span>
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
>>>>>>> feat/estrutura-e-telas-front
    </>
  );
}
