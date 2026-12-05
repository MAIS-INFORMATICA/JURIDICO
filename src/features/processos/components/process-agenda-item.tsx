import { CheckCircle2, Clock3, Copy, Eye } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { isDeadlineCompleted } from "@/features/processos/process-deadline-helpers";
import type { ConsolidatedDeadline } from "@/features/processos/types";

export interface ProcessAgendaItemProps {
  readonly item: ConsolidatedDeadline;
  readonly onToggleDeadline: (processId: string, deadlineId: string) => void;
  readonly onOpenProcess: (processId: string) => void;
  readonly onCopyCnj: (cnjNumber: string) => void;
}

export function ProcessAgendaItem({
  item,
  onToggleDeadline,
  onOpenProcess,
  onCopyCnj,
}: ProcessAgendaItemProps): ReactElement {
  const completed = isDeadlineCompleted(item.deadline);

  return (
    <li className="dashboard-card flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <input
          type="checkbox"
          checked={completed}
          aria-label={`${completed ? "Desmarcar" : "Marcar"} prazo ${item.deadline.type} do processo ${item.cnjNumber} como cumprido`}
          onChange={() => {
            onToggleDeadline(item.processId, item.deadline.id);
          }}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-input accent-primary"
        />
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`break-words text-sm font-semibold ${completed ? "line-through text-muted-foreground" : "text-foreground"}`}
            >
              {item.deadline.type}
            </span>
            {item.deadline.fatal && (
              <Badge variant="destructive" className="text-[10px]">
                Prazo fatal
              </Badge>
            )}
            <Badge variant={completed ? "secondary" : "outline"} className="text-[10px]">
              {completed && <CheckCircle2 size={11} className="mr-1" />}
              {completed ? "Cumprido" : "Pendente"}
            </Badge>
            <span className="inline-flex items-center gap-1 text-xs tabular-nums text-muted-foreground">
              <Clock3 size={12} className="shrink-0" />
              {item.deadline.dateLabel} · {item.deadline.time}
            </span>
          </div>
          <p className="break-words text-xs text-muted-foreground">{item.deadline.description}</p>
          <p className="break-words text-[11px] text-muted-foreground">
            <span className="font-mono font-medium tabular-nums break-all text-foreground">
              {item.cnjNumber}
            </span>{" "}
            · {item.clientName} · {item.subject} · {item.responsible}
          </p>
        </div>
      </div>
      <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto lg:shrink-0">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="flex-1 sm:flex-initial"
          aria-label={`Copiar CNJ ${item.cnjNumber}`}
          onClick={() => {
            onCopyCnj(item.cnjNumber);
          }}
        >
          <Copy size={13} />
          Copiar CNJ
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="flex-1 sm:flex-initial"
          onClick={() => {
            onOpenProcess(item.processId);
          }}
        >
          <Eye size={13} />
          Abrir ficha
        </Button>
      </div>
    </li>
  );
}
