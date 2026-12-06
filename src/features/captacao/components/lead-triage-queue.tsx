import { ChevronDown, ChevronUp, ClipboardList } from "lucide-react";
import { useState } from "react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { URGENCY_BADGE_VARIANTS } from "@/features/captacao/constants";
import type { TriagePendingItem } from "@/features/captacao/types";

export interface LeadTriageQueueProps {
  readonly items: ReadonlyArray<TriagePendingItem>;
  readonly onOpenLead: (leadId: string) => void;
}

export function LeadTriageQueue({ items, onOpenLead }: LeadTriageQueueProps): ReactElement {
  const [expanded, setExpanded] = useState(false);
  const highCount = items.filter((item) => item.urgency === "Alta").length;
  const duplicateCount = items.filter((item) => item.duplicateCount > 0).length;

  return (
    <section
      aria-label="Fila de pendências da triagem"
      className="min-w-0 rounded-lg border border-border bg-card p-3 text-xs"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-2">
          <ClipboardList size={15} className="mt-0.5 shrink-0 text-primary" />
          <div className="min-w-0">
            <p className="break-words font-semibold text-foreground">
              {`Fila de pendências da triagem (${items.length})`}
            </p>
            <p className="break-words text-muted-foreground">
              {`${highCount} alta urgência · ${duplicateCount} com alerta de duplicata no escritório ativo`}
            </p>
          </div>
        </div>
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-8 w-full shrink-0 text-xs sm:w-auto"
          onClick={() => {
            setExpanded((current) => !current);
          }}
        >
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          {expanded ? "Ocultar fila" : "Ver fila de triagem"}
        </Button>
      </div>

      {expanded && (
        <ul className="mt-3 space-y-2 border-t border-border pt-2.5">
          {items.length === 0 ? (
            <li className="text-muted-foreground">
              Nenhuma pendência de triagem ativa neste escritório.
            </li>
          ) : (
            items.map((item) => (
              <li
                key={item.leadId}
                className="flex min-w-0 flex-col gap-2 rounded-md border border-border bg-muted/20 p-2.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="break-words font-semibold text-foreground">
                      {item.leadName}
                    </span>
                    <Badge variant="outline">{item.stage}</Badge>
                    <Badge variant={URGENCY_BADGE_VARIANTS[item.urgency]}>
                      {`Urgência ${item.urgency}`}
                    </Badge>
                  </div>
                  <p className="break-words text-muted-foreground">
                    {`${item.summaryLabel} · Resp.: ${item.responsible}`}
                  </p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="secondary"
                  className="h-7 w-full shrink-0 text-xs sm:w-auto"
                  onClick={() => {
                    onOpenLead(item.leadId);
                  }}
                >
                  Abrir ficha
                </Button>
              </li>
            ))
          )}
        </ul>
      )}
    </section>
  );
}
