import { Copy, FileText, Pencil } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ProcessDeadlinesSection } from "@/features/processos/components/process-deadlines-section";
import { ProcessDetailMetadata } from "@/features/processos/components/process-detail-metadata";
import {
  ProcessPriorityBadge,
  ProcessSecretBadge,
  ProcessStatusBadge,
} from "@/features/processos/components/process-status-badge";
import type { LegalProcess, NewDeadlineInput } from "@/features/processos/types";

export interface ProcessDetailSheetProps {
  readonly process: LegalProcess | undefined;
  readonly onClose: () => void;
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
                <ProcessPriorityBadge priority={process.priority} />
                <ProcessSecretBadge secretJustice={process.secretJustice} />
              </div>
              <SheetTitle className="pt-1 font-mono text-lg">{process.cnjNumber}</SheetTitle>
              <SheetDescription>
                {process.clientName} · {process.subject}
              </SheetDescription>
            </SheetHeader>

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
