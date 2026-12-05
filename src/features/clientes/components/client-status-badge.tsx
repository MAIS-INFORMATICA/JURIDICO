import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import type { ClientStatus, PowerOfAttorneyStatus } from "@/features/clientes/types";

const CLIENT_STATUS_CLASS: Record<ClientStatus, string> = {
  Ativo: "border-transparent bg-success/15 text-success",
  "Em triagem": "border-transparent bg-gold/15 text-gold",
  Inativo: "border-border bg-muted text-muted-foreground",
};

const POA_STATUS_CLASS: Record<PowerOfAttorneyStatus, string> = {
  Assinada: "border-transparent bg-success/15 text-success",
  Pendente: "border-transparent bg-danger/15 text-danger",
  "Em revisão": "border-transparent bg-gold/15 text-gold",
};

export interface ClientStatusBadgeProps {
  readonly status: ClientStatus;
}

export function ClientStatusBadge({ status }: ClientStatusBadgeProps): ReactElement {
  return (
    <Badge variant="outline" className={`shrink-0 whitespace-nowrap ${CLIENT_STATUS_CLASS[status]}`}>
      {status}
    </Badge>
  );
}

export interface ClientPowerOfAttorneyBadgeProps {
  readonly status: PowerOfAttorneyStatus;
}

export function ClientPowerOfAttorneyBadge({
  status,
}: ClientPowerOfAttorneyBadgeProps): ReactElement {
  return (
    <Badge variant="outline" className={`shrink-0 whitespace-nowrap ${POA_STATUS_CLASS[status]}`}>
      Procuração: {status}
    </Badge>
  );
}
