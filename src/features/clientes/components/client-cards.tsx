import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
<<<<<<< HEAD
import { ClientCompletenessIndicator } from "@/features/clientes/components/client-completeness-indicator";
import {
  ClientPowerOfAttorneyBadge,
  ClientStatusBadge,
} from "@/features/clientes/components/client-status-badge";
=======
import { ClientStatusBadge } from "@/features/clientes/components/client-status-badge";
>>>>>>> feat/estrutura-e-telas-front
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
    <div className="grid grid-cols-1 gap-3 md:hidden">
      {clients.map((client) => (
        <article key={client.id} className="dashboard-card flex flex-col gap-3 p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-foreground">{client.name}</h2>
              <p className="text-[11px] text-muted-foreground">
                {client.maskedDocument} · {client.city}
              </p>
            </div>
<<<<<<< HEAD
            <div className="flex flex-wrap justify-end gap-1">
              <ClientStatusBadge status={client.status} />
              <ClientPowerOfAttorneyBadge status={client.powerOfAttorneyStatus} />
            </div>
=======
            <ClientStatusBadge status={client.status} />
>>>>>>> feat/estrutura-e-telas-front
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            <div>
              <span className="block text-[10px] uppercase">Área</span>
              <span className="font-medium text-foreground">{client.area}</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase">Processos</span>
              <span className="font-medium text-foreground">{client.linkedProcesses.length}</span>
            </div>
          </div>
<<<<<<< HEAD
          <ClientCompletenessIndicator client={client} variant="compact" />
=======
>>>>>>> feat/estrutura-e-telas-front
          <div className="flex items-center justify-between border-t border-border pt-2.5">
            <span className="text-[11px] text-muted-foreground">{client.responsible}</span>
            <div className="flex gap-1.5">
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
