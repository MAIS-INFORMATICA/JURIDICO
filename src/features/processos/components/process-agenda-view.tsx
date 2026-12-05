import { CalendarClock } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { ProcessAgendaItem } from "@/features/processos/components/process-agenda-item";
import {
  matchesDeadlineAgendaFilter,
  summarizeDeadlines,
} from "@/features/processos/process-deadline-helpers";
import type { ConsolidatedDeadline, DeadlineAgendaFilter } from "@/features/processos/types";
import { ScreenState } from "@/features/shared/components/screen-state";

export interface ProcessAgendaViewProps {
  readonly deadlines: ReadonlyArray<ConsolidatedDeadline>;
  readonly filter: DeadlineAgendaFilter;
  readonly onFilterChange: (filter: DeadlineAgendaFilter) => void;
  readonly onToggleDeadline: (processId: string, deadlineId: string) => void;
  readonly onOpenProcess: (processId: string) => void;
  readonly onCopyCnj: (cnjNumber: string) => void;
}

export function ProcessAgendaView({
  deadlines,
  filter,
  onFilterChange,
  onToggleDeadline,
  onOpenProcess,
  onCopyCnj,
}: ProcessAgendaViewProps): ReactElement {
  const summary = summarizeDeadlines(deadlines);
  const visibleDeadlines = deadlines.filter((item) => matchesDeadlineAgendaFilter(item, filter));

  const filterOptions: ReadonlyArray<{
    readonly id: DeadlineAgendaFilter;
    readonly label: string;
    readonly count: number;
  }> = [
    { id: "all", label: "Todos", count: summary.total },
    { id: "fatal", label: "Somente fatais", count: summary.fatal },
    { id: "pending", label: "Pendentes", count: summary.pending },
    { id: "completed", label: "Cumpridos", count: summary.completed },
  ];

  return (
    <section aria-label="Agenda consolidada de prazos" className="space-y-4">
      <div className="dashboard-card flex flex-wrap items-center justify-between gap-3 p-4">
        <div
          className="flex min-w-0 flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filtros da agenda de prazos"
        >
          {filterOptions.map((option) => (
            <Button
              key={option.id}
              type="button"
              size="sm"
              variant={filter === option.id ? "default" : "outline"}
              aria-pressed={filter === option.id}
              className="tabular-nums"
              onClick={() => {
                onFilterChange(option.id);
              }}
            >
              {option.label} ({option.count})
            </Button>
          ))}
        </div>
        <p className="text-xs tabular-nums text-muted-foreground">
          {summary.pending} pendente(s) · {summary.completed} cumprido(s)
        </p>
      </div>

      {visibleDeadlines.length === 0 ? (
        <ScreenState
          state="empty"
          emptyIcon={<CalendarClock size={20} />}
          emptyTitle="Nenhum prazo encontrado para o filtro selecionado"
          emptyDescription="Altere o filtro da agenda ou cadastre um novo prazo dentro da ficha do processo."
          emptyActionLabel={filter === "all" ? undefined : "Ver todos os prazos"}
          onEmptyAction={
            filter === "all"
              ? undefined
              : () => {
                  onFilterChange("all");
                }
          }
        />
      ) : (
        <ul className="space-y-2.5">
          {visibleDeadlines.map((item) => (
            <ProcessAgendaItem
              key={`${item.processId}-${item.deadline.id}`}
              item={item}
              onToggleDeadline={onToggleDeadline}
              onOpenProcess={onOpenProcess}
              onCopyCnj={onCopyCnj}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
