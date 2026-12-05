<<<<<<< HEAD
import { Lock } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import type { ProcessPriority, ProcessStatus } from "@/features/processos/types";
=======
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import type { ProcessStatus } from "@/features/processos/types";
>>>>>>> feat/estrutura-e-telas-front

const PROCESS_STATUS_CLASS: Record<ProcessStatus, string> = {
  "Em andamento": "border-transparent bg-primary/10 text-primary",
  Concluso: "border-transparent bg-gold/15 text-gold",
  Suspenso: "border-transparent bg-danger/15 text-danger",
  Sentenciado: "border-transparent bg-success/15 text-success",
  Finalizado: "border-border bg-muted text-muted-foreground",
};

<<<<<<< HEAD
const PRIORITY_CLASS: Record<ProcessPriority, string> = {
  Normal: "border-border bg-muted text-muted-foreground",
  "Idoso (60+)": "border-transparent bg-gold/15 text-gold",
  "Doença grave": "border-transparent bg-danger/15 text-danger",
  "Urgente / Liminar": "border-transparent bg-danger/15 text-danger",
};

=======
>>>>>>> feat/estrutura-e-telas-front
export interface ProcessStatusBadgeProps {
  readonly status: ProcessStatus;
}

export function ProcessStatusBadge({ status }: ProcessStatusBadgeProps): ReactElement {
  return (
    <Badge variant="outline" className={PROCESS_STATUS_CLASS[status]}>
      {status}
    </Badge>
  );
}
<<<<<<< HEAD

export interface ProcessPriorityBadgeProps {
  readonly priority: ProcessPriority;
}

export function ProcessPriorityBadge({ priority }: ProcessPriorityBadgeProps): ReactElement | null {
  if (priority === "Normal") {
    return null;
  }
  return (
    <Badge variant="outline" className={`text-[10px] ${PRIORITY_CLASS[priority]}`}>
      {priority}
    </Badge>
  );
}

export interface ProcessSecretBadgeProps {
  readonly secretJustice: boolean;
}

export function ProcessSecretBadge({
  secretJustice,
}: ProcessSecretBadgeProps): ReactElement | null {
  if (!secretJustice) {
    return null;
  }
  return (
    <Badge variant="outline" className="gap-1 border-border bg-muted/70 text-[10px] text-muted-foreground">
      <Lock size={10} />
      Segredo de justiça
    </Badge>
  );
}
=======
>>>>>>> feat/estrutura-e-telas-front
