import { Eye, Pencil } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ClientCards } from "@/features/clientes/components/client-cards";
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

export interface ClientListProps {
  readonly clients: ReadonlyArray<ClientProfile>;
  readonly onSelectClient: (client: ClientProfile) => void;
  readonly onEditClient: (client: ClientProfile) => void;
}

export function ClientList({
  clients,
  onSelectClient,
  onEditClient,
}: ClientListProps): ReactElement {
  return (
    <>
      <div className="dashboard-card hidden overflow-hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-5 text-xs">Cliente</TableHead>
              <TableHead className="text-xs">Documento</TableHead>
              <TableHead className="text-xs">Área</TableHead>
<<<<<<< HEAD
              <TableHead className="text-xs">Status / Procuração</TableHead>
              <TableHead className="text-xs">Completude</TableHead>
=======
              <TableHead className="text-xs">Status</TableHead>
>>>>>>> feat/estrutura-e-telas-front
              <TableHead className="text-xs">Responsável</TableHead>
              <TableHead className="text-xs">Processos</TableHead>
              <TableHead className="pr-5 text-right text-xs">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clients.map((client) => (
              <TableRow
                key={client.id}
                className="cursor-pointer"
                onClick={() => {
                  onSelectClient(client);
                }}
              >
                <TableCell className="pl-5">
                  <div className="font-medium text-foreground">{client.name}</div>
                  <div className="text-[11px] text-muted-foreground">
                    {client.personType} · {client.city}
                  </div>
                </TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">
                  {client.maskedDocument}
                </TableCell>
                <TableCell className="text-xs">{client.area}</TableCell>
                <TableCell>
<<<<<<< HEAD
                  <div className="flex flex-wrap items-center gap-1.5">
                    <ClientStatusBadge status={client.status} />
                    <ClientPowerOfAttorneyBadge status={client.powerOfAttorneyStatus} />
                  </div>
                </TableCell>
                <TableCell>
                  <ClientCompletenessIndicator client={client} variant="compact" />
=======
                  <ClientStatusBadge status={client.status} />
>>>>>>> feat/estrutura-e-telas-front
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">{client.responsible}</TableCell>
                <TableCell className="text-xs font-medium">
                  {client.linkedProcesses.length}
                </TableCell>
                <TableCell
                  className="pr-5 text-right"
                  onClick={(event) => {
                    event.stopPropagation();
                  }}
                >
                  <div className="flex justify-end gap-1.5">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      aria-label={`Ver ficha de ${client.name}`}
                      onClick={() => {
                        onSelectClient(client);
                      }}
                    >
                      <Eye size={13} />
                      Ficha
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-label={`Editar ${client.name}`}
                      onClick={() => {
                        onEditClient(client);
                      }}
                    >
                      <Pencil size={13} />
                      Editar
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <ClientCards
        clients={clients}
        onSelectClient={onSelectClient}
        onEditClient={onEditClient}
      />
    </>
  );
}
