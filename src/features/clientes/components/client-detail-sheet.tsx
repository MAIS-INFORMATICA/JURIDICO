import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Pencil } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ClientChecklistPanel } from "@/features/clientes/components/client-checklist-panel";
import { ClientCompletenessIndicator } from "@/features/clientes/components/client-completeness-indicator";
import { ClientDetailInfo } from "@/features/clientes/components/client-detail-info";
import {
  ClientPowerOfAttorneyBadge,
  ClientStatusBadge,
} from "@/features/clientes/components/client-status-badge";
import type { ClientProfile } from "@/features/clientes/types";

export interface ClientDetailSheetProps {
  readonly client: ClientProfile | undefined;
  readonly onClose: () => void;
  readonly onEdit: (client: ClientProfile) => void;
  readonly onToggleDocument: (clientId: string, docId: string) => void;
}

export function ClientDetailSheet({
  client,
  onClose,
  onEdit,
  onToggleDocument,
}: ClientDetailSheetProps): ReactElement {
  return (
    <Sheet
      open={client !== undefined}
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <SheetContent className="max-h-[100dvh] w-full overflow-y-auto p-4 sm:max-w-lg sm:p-6">
        {client !== undefined && (
          <div className="flex min-w-0 flex-col gap-5 pt-2">
            <SheetHeader className="min-w-0 pr-6 text-left">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <ClientStatusBadge status={client.status} />
                <ClientPowerOfAttorneyBadge status={client.powerOfAttorneyStatus} />
                <span className="rounded bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                  {client.personType}
                </span>
              </div>
              <SheetTitle className="break-words pt-1 text-lg sm:text-xl">{client.name}</SheetTitle>
              <SheetDescription className="break-words">
                Documento sintético: {client.maskedDocument} · Cadastro fictício demonstrativo
              </SheetDescription>
            </SheetHeader>

            <ClientCompletenessIndicator client={client} variant="detailed" />

            <ClientDetailInfo client={client} />

            <ClientChecklistPanel
              clientId={client.id}
              powerOfAttorneyStatus={client.powerOfAttorneyStatus}
              checklist={client.documentsChecklist}
              onToggleDocument={onToggleDocument}
            />

            <div className="min-w-0 space-y-2">
              <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Observações do atendimento
              </h3>
              <p className="break-words rounded-lg border border-border p-3 text-xs leading-relaxed text-foreground">
                {client.notes}
              </p>
            </div>

            <div className="min-w-0 space-y-2">
              <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Processos vinculados ({client.linkedProcesses.length})
              </h3>
              {client.linkedProcesses.length === 0 ? (
                <p className="rounded-lg border border-dashed border-border p-3 text-xs text-muted-foreground">
                  Nenhum processo vinculado nesta simulação.
                </p>
              ) : (
                <ul className="space-y-2">
                  {client.linkedProcesses.map((cnj) => (
                    <li
                      key={cnj}
                      className="flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-lg border border-border px-3 py-2 text-xs"
                    >
                      <span className="min-w-0 break-all font-mono font-medium text-foreground">
                        {cnj}
                      </span>
                      <Button asChild variant="ghost" size="sm" className="shrink-0">
                        <Link to="/processos" search={{ processo: cnj }}>
                          Abrir
                          <ArrowUpRight size={13} />
                        </Link>
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex flex-col gap-2 border-t border-border pt-4 sm:flex-row">
              <Button asChild className="w-full min-w-0 flex-1 sm:w-auto">
                <Link to="/processos" search={{ cliente: client.id }}>
                  Ver processos do cliente
                  <ArrowUpRight size={14} className="shrink-0" />
                </Link>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full min-w-0 sm:w-auto"
                onClick={() => {
                  onEdit(client);
                }}
              >
                <Pencil size={14} className="shrink-0" />
                Editar cadastro
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
