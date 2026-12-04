import { Clock3, Eye } from "lucide-react";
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
import { ProcessStatusBadge } from "@/features/processos/components/process-status-badge";
import type { LegalProcess } from "@/features/processos/types";

export interface ProcessListProps {
  readonly processes: ReadonlyArray<LegalProcess>;
  readonly onSelectProcess: (process: LegalProcess) => void;
}

export function ProcessList({ processes, onSelectProcess }: ProcessListProps): ReactElement {
  return (
    <>
      <div className="dashboard-card hidden overflow-hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-5 text-xs">Número CNJ / Assunto</TableHead>
              <TableHead className="text-xs">Cliente</TableHead>
              <TableHead className="text-xs">Área</TableHead>
              <TableHead className="text-xs">Fase</TableHead>
              <TableHead className="text-xs">Status</TableHead>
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
                <TableCell className="text-xs font-medium">{process.clientName}</TableCell>
                <TableCell className="text-xs">{process.area}</TableCell>
                <TableCell className="text-xs text-muted-foreground">{process.phase}</TableCell>
                <TableCell>
                  <ProcessStatusBadge status={process.status} />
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
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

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
    </>
  );
}
