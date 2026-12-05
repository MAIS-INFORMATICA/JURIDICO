import type { ReactElement } from "react";
import { Progress } from "@/components/ui/progress";
import type { ChecklistEntry } from "@/features/captacao/types";

export interface LeadChecklistProgressProps {
  readonly leadName: string;
  readonly checklist: ReadonlyArray<ChecklistEntry>;
}

export function LeadChecklistProgress({
  leadName,
  checklist,
}: LeadChecklistProgressProps): ReactElement {
  const totalCount = checklist.length;
  const doneCount = checklist.filter((entry) => entry.done).length;
  const progressPercent = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  return (
    <div className="min-w-0 space-y-1">
      <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-muted-foreground">
        <span>Triagem</span>
        <span className="font-medium text-foreground tabular-nums">{`${doneCount}/${totalCount} concluídos`}</span>
      </div>
      <Progress
        value={progressPercent}
        aria-label={`Progresso do checklist de ${leadName}`}
        className="h-1.5 w-full"
      />
    </div>
  );
}
