import { ClipboardCheck } from "lucide-react";
import type { ReactElement } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { ClientPowerOfAttorneyBadge } from "@/features/clientes/components/client-status-badge";
import type { ClientDocumentCheck, PowerOfAttorneyStatus } from "@/features/clientes/types";

export interface ClientChecklistPanelProps {
  readonly clientId: string;
  readonly powerOfAttorneyStatus: PowerOfAttorneyStatus;
  readonly checklist: ReadonlyArray<ClientDocumentCheck>;
  readonly onToggleDocument: (clientId: string, docId: string) => void;
}

export function ClientChecklistPanel({
  clientId,
  powerOfAttorneyStatus,
  checklist,
  onToggleDocument,
}: ClientChecklistPanelProps): ReactElement {
  const checkedCount = checklist.filter((doc) => doc.checked).length;

  return (
    <section aria-label="Documentação e procuração" className="min-w-0 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="flex min-w-0 items-center gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          <ClipboardCheck size={14} className="shrink-0 text-primary" />
          <span className="min-w-0 break-words">
            Checklist documental ({checkedCount}/{checklist.length})
          </span>
        </h3>
        <ClientPowerOfAttorneyBadge status={powerOfAttorneyStatus} />
      </div>
      <div className="space-y-1.5">
        {checklist.map((doc) => {
          const checkboxId = `client-doc-${clientId}-${doc.id}`;
          return (
            <label
              key={doc.id}
              htmlFor={checkboxId}
              className="flex min-w-0 cursor-pointer items-start justify-between gap-2 rounded-lg border border-border px-3 py-2 text-xs hover:bg-muted/40 sm:items-center"
            >
              <span className="flex min-w-0 items-start gap-2.5 sm:items-center">
                <Checkbox
                  id={checkboxId}
                  checked={doc.checked}
                  className="mt-0.5 shrink-0 sm:mt-0"
                  onCheckedChange={() => {
                    onToggleDocument(clientId, doc.id);
                  }}
                />
                <span
                  className={`min-w-0 break-words ${doc.checked ? "text-muted-foreground line-through" : "text-foreground"}`}
                >
                  {doc.label}
                </span>
              </span>
              <span className="shrink-0 text-[10px] font-medium text-muted-foreground">
                {doc.checked ? "Conferido" : "Pendente"}
              </span>
            </label>
          );
        })}
      </div>
    </section>
  );
}
