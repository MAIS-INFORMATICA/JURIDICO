import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Pencil, Phone, Scale, UserCheck } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ClientStatusBadge } from "@/features/clientes/components/client-status-badge";
import type { ClientProfile } from "@/features/clientes/types";

export interface ClientDetailSheetProps {
  readonly client: ClientProfile | undefined;
  readonly onClose: () => void;
  readonly onEdit: (client: ClientProfile) => void;
}

export function ClientDetailSheet({
  client,
  onClose,
  onEdit,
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
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        {client !== undefined && (
          <div className="flex flex-col gap-5 pt-2">
            <SheetHeader>
              <div className="flex flex-wrap items-center gap-2">
                <ClientStatusBadge status={client.status} />
                <span className="rounded bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                  {client.personType}
                </span>
              </div>
              <SheetTitle className="pt-1 text-xl">{client.name}</SheetTitle>
              <SheetDescription>
                Documento sintético: {client.maskedDocument} · Cadastro fictício demonstrativo
              </SheetDescription>
            </SheetHeader>

            <div className="grid grid-cols-1 gap-3 rounded-lg border border-border bg-muted/30 p-4 text-xs">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail size={14} className="shrink-0 text-primary" />
                <span>{client.email}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone size={14} className="shrink-0 text-primary" />
                <span>{client.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin size={14} className="shrink-0 text-primary" />
                <span>{client.city}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Scale size={14} className="shrink-0 text-primary" />
                <span>Área predominante: {client.area}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <UserCheck size={14} className="shrink-0 text-primary" />
                <span>Responsável: {client.responsible}</span>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                Observações do atendimento
              </h3>
              <p className="rounded-lg border border-border p-3 text-xs leading-relaxed text-foreground">
                {client.notes}
              </p>
            </div>

            <div className="space-y-2">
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
                      className="flex items-center justify-between gap-2 rounded-lg border border-border px-3 py-2 text-xs"
                    >
                      <span className="font-mono font-medium text-foreground">{cnj}</span>
                      <Button asChild variant="ghost" size="sm">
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
              <Button asChild className="flex-1">
                <Link to="/processos" search={{ cliente: client.id }}>
                  Ver processos do cliente
                  <ArrowUpRight size={14} />
                </Link>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  onEdit(client);
                }}
              >
                <Pencil size={14} />
                Editar cadastro
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
