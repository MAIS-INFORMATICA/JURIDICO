<<<<<<< HEAD
import { Copy, FileText, Pencil } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
=======
import { Building2, Clock3, FileText, Scale, UserCheck } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
>>>>>>> feat/estrutura-e-telas-front
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
<<<<<<< HEAD
import { ProcessDeadlinesSection } from "@/features/processos/components/process-deadlines-section";
import { ProcessDetailMetadata } from "@/features/processos/components/process-detail-metadata";
import {
  ProcessPriorityBadge,
  ProcessSecretBadge,
  ProcessStatusBadge,
} from "@/features/processos/components/process-status-badge";
import type { LegalProcess, NewDeadlineInput } from "@/features/processos/types";
=======
import { ProcessStatusBadge } from "@/features/processos/components/process-status-badge";
import type { LegalProcess } from "@/features/processos/types";
>>>>>>> feat/estrutura-e-telas-front

export interface ProcessDetailSheetProps {
  readonly process: LegalProcess | undefined;
  readonly onClose: () => void;
<<<<<<< HEAD
  readonly onEdit: (process: LegalProcess) => void;
  readonly onCopyCnj: (cnjNumber: string) => void;
  readonly onAddDeadline: (processId: string, input: NewDeadlineInput) => void;
  readonly onToggleDeadline: (processId: string, deadlineId: string) => void;
}

export function ProcessDetailSheet({
  process,
  onClose,
  onEdit,
  onCopyCnj,
  onAddDeadline,
  onToggleDeadline,
}: ProcessDetailSheetProps): ReactElement {
=======
}

export function ProcessDetailSheet({ process, onClose }: ProcessDetailSheetProps): ReactElement {
>>>>>>> feat/estrutura-e-telas-front
  return (
    <Sheet
      open={process !== undefined}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
        {process !== undefined && (
          <div className="flex flex-col gap-5 pt-2">
            <SheetHeader>
              <div className="flex flex-wrap items-center gap-2">
                <ProcessStatusBadge status={process.status} />
                <Badge variant="secondary" className="text-[11px]">
                  Fase: {process.phase}
                </Badge>
<<<<<<< HEAD
                <ProcessPriorityBadge priority={process.priority} />
                <ProcessSecretBadge secretJustice={process.secretJustice} />
=======
>>>>>>> feat/estrutura-e-telas-front
              </div>
              <SheetTitle className="pt-1 font-mono text-lg">{process.cnjNumber}</SheetTitle>
              <SheetDescription>
                {process.clientName} · {process.subject}
              </SheetDescription>
            </SheetHeader>

<<<<<<< HEAD
            <div className="flex flex-wrap justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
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
                onClick={() => {
                  onEdit(process);
                }}
              >
                <Pencil size={13} />
                Editar processo
              </Button>
            </div>

            <ProcessDetailMetadata process={process} />

            <ProcessDeadlinesSection
              processId={process.id}
              deadlines={process.deadlines}
              onAddDeadline={onAddDeadline}
              onToggleDeadline={onToggleDeadline}
            />
=======
            <div className="grid grid-cols-1 gap-2.5 rounded-lg border border-border bg-muted/30 p-4 text-xs">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Building2 size={14} className="shrink-0 text-primary" />
                <span>{process.court}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Scale size={14} className="shrink-0 text-primary" />
                <span>Área: {process.area}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <UserCheck size={14} className="shrink-0 text-primary" />
                <span>Responsável: {process.responsible}</span>
              </div>
            </div>

            <section aria-label="Prazos vinculados" className="space-y-2.5">
              <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Prazos vinculados ({process.deadlines.length})
              </h3>
              {process.deadlines.length === 0 ? (
                <p className="rounded-lg border border-dashed border-border p-3 text-xs text-muted-foreground">
                  Nenhum prazo pendente registrado neste processo fictício.
                </p>
              ) : (
                <ul className="space-y-2">
                  {process.deadlines.map((deadline) => (
                    <li
                      key={deadline.id}
                      className="rounded-lg border border-border bg-card p-3 text-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-foreground">{deadline.type}</span>
                        <div className="flex items-center gap-2">
                          {deadline.fatal && (
                            <Badge variant="destructive" className="text-[10px]">
                              Prazo fatal
                            </Badge>
                          )}
                          <span className="inline-flex items-center gap-1 text-muted-foreground">
                            <Clock3 size={12} />
                            {deadline.dateLabel} · {deadline.time}
                          </span>
                        </div>
                      </div>
                      <p className="mt-1.5 text-muted-foreground">{deadline.description}</p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
>>>>>>> feat/estrutura-e-telas-front

            <section aria-label="Documento sintético" className="space-y-2.5">
              <div className="flex items-center gap-2">
                <FileText size={14} className="text-primary" />
                <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                  Documento sintético (prévia demonstrativa)
                </h3>
              </div>
              <div className="rounded-lg border border-border bg-muted/40 p-4">
                <p className="mb-2 text-xs font-semibold text-foreground">
                  {process.syntheticDocumentTitle}
                </p>
                <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-muted-foreground">
                  {process.syntheticDocumentPreview}
                </pre>
              </div>
            </section>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
