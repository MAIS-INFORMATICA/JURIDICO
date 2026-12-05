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
      <SheetContent className="max-h-[100dvh] w-full overflow-y-auto p-4 sm:max-w-xl sm:p-6">
        {process !== undefined && (
          <div className="flex flex-col gap-5 pt-2">
            <SheetHeader className="pr-8 text-left">
              <div className="flex flex-wrap items-center gap-2">
                <ProcessStatusBadge status={process.status} />
                <Badge variant="secondary" className="text-[11px]">
                  Fase: {process.phase}
                </Badge>
                <ProcessPriorityBadge priority={process.priority} />
                <ProcessSecretBadge secretJustice={process.secretJustice} />
              </div>
              <SheetTitle className="pt-1 font-mono text-base break-all tabular-nums sm:text-lg">
                {process.cnjNumber}
              </SheetTitle>
              <SheetDescription className="break-words">
                {process.clientName} · {process.subject}
              </SheetDescription>
            </SheetHeader>

            <div className="flex flex-wrap gap-2 sm:justify-end">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="flex-1 sm:flex-initial"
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
                <p className="mb-2 break-words text-xs font-semibold text-foreground">
                  {process.syntheticDocumentTitle}
                </p>
                <pre className="overflow-x-auto whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-muted-foreground">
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
