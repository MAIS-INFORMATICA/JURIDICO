import { AlertTriangle } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { DuplicateCandidate } from "@/features/captacao/types";

export interface LeadDuplicateAlertProps {
  readonly candidates: ReadonlyArray<DuplicateCandidate>;
  readonly onInspectLead?: (leadId: string) => void;
}

export function LeadDuplicateAlert({
  candidates,
  onInspectLead,
}: LeadDuplicateAlertProps): ReactElement | null {
  if (candidates.length === 0) {
    return null;
  }

  return (
    <div
      role="alert"
      aria-label="Alerta de possível duplicata no escritório ativo"
      className="min-w-0 space-y-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 text-xs"
    >
      <div className="flex min-w-0 items-start gap-2">
        <AlertTriangle size={15} className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" />
        <div className="min-w-0 flex-1 space-y-0.5">
          <p className="break-words font-semibold text-foreground">
            {`Possível duplicata ou conflito no escritório ativo (${candidates.length})`}
          </p>
          <p className="break-words text-muted-foreground">
            Comparação restrita ao escritório atual; nenhuma mesclagem automática é executada.
          </p>
        </div>
      </div>

      <ul className="space-y-2">
        {candidates.map((candidate) => (
          <li
            key={candidate.leadId}
            className="min-w-0 space-y-1.5 rounded-md border border-border bg-background/80 p-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="min-w-0 break-words font-semibold text-foreground">
                {candidate.leadName}
              </span>
              <Badge variant="outline">{candidate.stage}</Badge>
            </div>
            <p className="break-words text-muted-foreground">
              {`${candidate.subject} · Resp.: ${candidate.responsible}`}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {candidate.reasons.map((reason) => (
                  <Badge key={reason} variant="secondary" className="text-[11px]">
                    {reason}
                  </Badge>
                ))}
              </div>
              {onInspectLead !== undefined && (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="h-7 w-full text-xs sm:w-auto"
                  onClick={() => {
                    onInspectLead(candidate.leadId);
                  }}
                >
                  Abrir ficha
                </Button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
