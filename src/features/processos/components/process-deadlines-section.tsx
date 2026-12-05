import { Clock3, Plus } from "lucide-react";
import { useState } from "react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProcessDeadlineForm } from "@/features/processos/components/process-deadline-form";
import type { LinkedDeadline, NewDeadlineInput } from "@/features/processos/types";

export interface ProcessDeadlinesSectionProps {
  readonly processId: string;
  readonly deadlines: ReadonlyArray<LinkedDeadline>;
  readonly onAddDeadline: (processId: string, input: NewDeadlineInput) => void;
}

export function ProcessDeadlinesSection({
  processId,
  deadlines,
  onAddDeadline,
}: ProcessDeadlinesSectionProps): ReactElement {
  const [formVisible, setFormVisible] = useState(false);

  return (
    <section aria-label="Prazos vinculados" className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Prazos vinculados ({deadlines.length})
        </h3>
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
        </ul>
      )}
    </section>
  );
}
