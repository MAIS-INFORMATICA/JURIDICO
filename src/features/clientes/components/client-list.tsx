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
import { ClientCompletenessIndicator } from "@/features/clientes/components/client-completeness-indicator";
import {
  ClientPowerOfAttorneyBadge,
  ClientStatusBadge,
} from "@/features/clientes/components/client-status-badge";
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
      <div className="dashboard-card hidden overflow-x-auto xl:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-4 text-xs 2xl:pl-5">Cliente</TableHead>
              <TableHead className="text-xs">Documento</TableHead>
              <TableHead className="text-xs">Área</TableHead>
              <TableHead className="text-xs">Status / Procuração</TableHead>
              <TableHead className="text-xs">Completude</TableHead>
              <TableHead className="text-xs">Responsável</TableHead>
              <TableHead className="text-xs">Processos</TableHead>
              <TableHead className="pr-4 text-right text-xs 2xl:pr-5">Ações</TableHead>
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
                <TableCell className="min-w-[170px] pl-4 2xl:min-w-[180px] 2xl:pl-5">
                  <div className="min-w-0 break-words font-medium text-foreground">{client.name}</div>
                  <div className="min-w-0 break-words text-[11px] text-muted-foreground">
                    {client.personType} · {client.city}
                  </div>
                </TableCell>
                <TableCell className="min-w-0 whitespace-nowrap font-mono text-xs tabular-nums text-muted-foreground">
                  {client.maskedDocument}
                </TableCell>
                <TableCell className="min-w-0 break-words text-xs">{client.area}</TableCell>
                <TableCell className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <ClientStatusBadge status={client.status} />
                    <ClientPowerOfAttorneyBadge status={client.powerOfAttorneyStatus} />
                  </div>
                </TableCell>
                <TableCell className="min-w-0">
                  <ClientCompletenessIndicator client={client} variant="compact" />
                </TableCell>
                <TableCell className="min-w-0 break-words text-xs text-muted-foreground">
                  {client.responsible}
                </TableCell>
                <TableCell className="min-w-0 text-xs font-medium tabular-nums">
                  {client.linkedProcesses.length}
                </TableCell>
                <TableCell
                  className="min-w-0 pr-4 text-right 2xl:pr-5"
                  onClick={(event) => {
                    event.stopPropagation();
                  }}
                >
                  <div className="flex flex-wrap justify-end gap-1.5">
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
