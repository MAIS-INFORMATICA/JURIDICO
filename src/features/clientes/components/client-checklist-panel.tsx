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
    <section aria-label="Documentação e procuração" className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          <ClipboardCheck size={14} className="text-primary" />
          Checklist documental ({checkedCount}/{checklist.length})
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
              className="flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-border px-3 py-2 text-xs hover:bg-muted/40"
            >
              <span className="flex items-center gap-2.5">
                <Checkbox
                  id={checkboxId}
                  checked={doc.checked}
                  onCheckedChange={() => {
                    onToggleDocument(clientId, doc.id);
                  }}
                />
                <span className={doc.checked ? "text-muted-foreground line-through" : "text-foreground"}>
                  {doc.label}
                </span>
              </span>
              <span className="text-[10px] font-medium text-muted-foreground">
                {doc.checked ? "Conferido" : "Pendente"}
              </span>
            </label>
          );
        })}
      </div>
    </section>
  );
}
