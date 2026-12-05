import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
<<<<<<< HEAD
import type { ClientStatus, PowerOfAttorneyStatus } from "@/features/clientes/types";
=======
import type { ClientStatus } from "@/features/clientes/types";
>>>>>>> feat/estrutura-e-telas-front

const CLIENT_STATUS_CLASS: Record<ClientStatus, string> = {
  Ativo: "border-transparent bg-success/15 text-success",
  "Em triagem": "border-transparent bg-gold/15 text-gold",
  Inativo: "border-border bg-muted text-muted-foreground",
};

<<<<<<< HEAD
const POA_STATUS_CLASS: Record<PowerOfAttorneyStatus, string> = {
  Assinada: "border-transparent bg-success/15 text-success",
  Pendente: "border-transparent bg-danger/15 text-danger",
  "Em revisão": "border-transparent bg-gold/15 text-gold",
};

=======
>>>>>>> feat/estrutura-e-telas-front
export interface ClientStatusBadgeProps {
  readonly status: ClientStatus;
}

export function ClientStatusBadge({ status }: ClientStatusBadgeProps): ReactElement {
  return (
    <Badge variant="outline" className={CLIENT_STATUS_CLASS[status]}>
      {status}
    </Badge>
  );
}
<<<<<<< HEAD

export interface ClientPowerOfAttorneyBadgeProps {
  readonly status: PowerOfAttorneyStatus;
}

export function ClientPowerOfAttorneyBadge({
  status,
}: ClientPowerOfAttorneyBadgeProps): ReactElement {
  return (
    <Badge variant="outline" className={POA_STATUS_CLASS[status]}>
      Procuração: {status}
    </Badge>
  );
}
=======
>>>>>>> feat/estrutura-e-telas-front
