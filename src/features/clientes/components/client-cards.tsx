import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { ClientCompletenessIndicator } from "@/features/clientes/components/client-completeness-indicator";
import {
  ClientPowerOfAttorneyBadge,
  ClientStatusBadge,
} from "@/features/clientes/components/client-status-badge";
import type { ClientProfile } from "@/features/clientes/types";

export interface ClientCardsProps {
  readonly clients: ReadonlyArray<ClientProfile>;
  readonly onSelectClient: (client: ClientProfile) => void;
  readonly onEditClient: (client: ClientProfile) => void;
}

export function ClientCards({
  clients,
  onSelectClient,
  onEditClient,
}: ClientCardsProps): ReactElement {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:hidden">
      {clients.map((client) => (
        <article key={client.id} className="dashboard-card flex min-w-0 flex-col gap-3 p-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h2 className="break-words text-sm font-semibold text-foreground">{client.name}</h2>
              <p className="break-words text-[11px] text-muted-foreground">
                {client.maskedDocument} · {client.city}
              </p>
            </div>
            <div className="flex flex-wrap gap-1">
              <ClientStatusBadge status={client.status} />
              <ClientPowerOfAttorneyBadge status={client.powerOfAttorneyStatus} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            <div className="min-w-0">
              <span className="block text-[10px] uppercase">Área</span>
              <span className="block break-words font-medium text-foreground">{client.area}</span>
            </div>
            <div className="min-w-0">
              <span className="block text-[10px] uppercase">Processos</span>
              <span className="font-medium tabular-nums text-foreground">
                {client.linkedProcesses.length}
              </span>
            </div>
          </div>
          <ClientCompletenessIndicator client={client} variant="compact" />
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5">
            <span className="min-w-0 break-words text-[11px] text-muted-foreground">
              {client.responsible}
            </span>
            <div className="flex flex-wrap gap-1.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  onSelectClient(client);
                }}
              >
                Ver ficha
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  onEditClient(client);
                }}
              >
                Editar
              </Button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
