import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import type { ClientStatus } from "@/features/clientes/types";

const CLIENT_STATUS_CLASS: Record<ClientStatus, string> = {
  Ativo: "border-transparent bg-success/15 text-success",
  "Em triagem": "border-transparent bg-gold/15 text-gold",
  Inativo: "border-border bg-muted text-muted-foreground",
};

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
