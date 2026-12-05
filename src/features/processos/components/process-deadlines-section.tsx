<<<<<<< HEAD
import { CheckCircle2, Clock3, Plus } from "lucide-react";
=======
import { Clock3, Plus } from "lucide-react";
>>>>>>> feat/campos-completos-telas
import { useState } from "react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProcessDeadlineForm } from "@/features/processos/components/process-deadline-form";
<<<<<<< HEAD
import { isDeadlineCompleted } from "@/features/processos/process-deadline-helpers";
=======
>>>>>>> feat/campos-completos-telas
import type { LinkedDeadline, NewDeadlineInput } from "@/features/processos/types";

export interface ProcessDeadlinesSectionProps {
  readonly processId: string;
  readonly deadlines: ReadonlyArray<LinkedDeadline>;
  readonly onAddDeadline: (processId: string, input: NewDeadlineInput) => void;
<<<<<<< HEAD
  readonly onToggleDeadline: (processId: string, deadlineId: string) => void;
=======
>>>>>>> feat/campos-completos-telas
}

export function ProcessDeadlinesSection({
  processId,
  deadlines,
  onAddDeadline,
<<<<<<< HEAD
  onToggleDeadline,
}: ProcessDeadlinesSectionProps): ReactElement {
  const [formVisible, setFormVisible] = useState(false);
  const completedCount = deadlines.filter((item) => isDeadlineCompleted(item)).length;
  const pendingCount = deadlines.length - completedCount;
=======
}: ProcessDeadlinesSectionProps): ReactElement {
  const [formVisible, setFormVisible] = useState(false);
>>>>>>> feat/campos-completos-telas

  return (
    <section aria-label="Prazos vinculados" className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
<<<<<<< HEAD
        <div>
          <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Prazos vinculados ({deadlines.length})
          </h3>
          {deadlines.length > 0 && (
            <p className="text-[11px] text-muted-foreground">
              {pendingCount} pendente(s) · {completedCount} cumprido(s)
            </p>
          )}
        </div>
=======
        <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Prazos vinculados ({deadlines.length})
        </h3>
>>>>>>> feat/campos-completos-telas
        {!formVisible && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setFormVisible(true);
            }}
          >
            <Plus size={13} />
            Novo prazo vinculado
          </Button>
        )}
      </div>

      {formVisible && (
        <ProcessDeadlineForm
          onCancel={() => {
            setFormVisible(false);
          }}
          onSubmit={(input) => {
            onAddDeadline(processId, input);
            setFormVisible(false);
          }}
        />
      )}

      {deadlines.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border p-3 text-xs text-muted-foreground">
          Nenhum prazo pendente registrado neste processo fictício.
        </p>
      ) : (
        <ul className="space-y-2">
<<<<<<< HEAD
          {deadlines.map((deadline) => {
            const completed = isDeadlineCompleted(deadline);
            return (
              <li
                key={deadline.id}
                className="rounded-lg border border-border bg-card p-3 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={completed}
                      aria-label={`${completed ? "Desmarcar" : "Marcar"} prazo ${deadline.type} como cumprido`}
                      onChange={() => {
                        onToggleDeadline(processId, deadline.id);
                      }}
                      className="h-4 w-4 cursor-pointer rounded border-input accent-primary"
                    />
                    <span
                      className={`font-semibold ${completed ? "line-through text-muted-foreground" : "text-foreground"}`}
                    >
                      {deadline.type}
                    </span>
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    {deadline.fatal && (
                      <Badge variant="destructive" className="text-[10px]">
                        Prazo fatal
                      </Badge>
                    )}
                    <Badge variant={completed ? "secondary" : "outline"} className="text-[10px]">
                      {completed && <CheckCircle2 size={10} className="mr-1" />}
                      {completed ? "Cumprido" : "Pendente"}
                    </Badge>
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <Clock3 size={12} />
                      {deadline.dateLabel} · {deadline.time}
                    </span>
                  </div>
                </div>
                <p className="mt-1.5 text-muted-foreground">{deadline.description}</p>
              </li>
            );
          })}
=======
          {deadlines.map((deadline) => (
            <li
              key={deadline.id}
              className="rounded-lg border border-border bg-card p-3 text-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-foreground">{deadline.type}</span>
                <div className="flex items-center gap-2">
                  {deadline.fatal && (
                    <Badge variant="destructive" className="text-[10px]">
                      Prazo fatal
                    </Badge>
                  )}
                  <span className="inline-flex items-center gap-1 text-muted-foreground">
                    <Clock3 size={12} />
                    {deadline.dateLabel} · {deadline.time}
                  </span>
                </div>
              </div>
              <p className="mt-1.5 text-muted-foreground">{deadline.description}</p>
            </li>
          ))}
>>>>>>> feat/campos-completos-telas
        </ul>
      )}
    </section>
  );
}
