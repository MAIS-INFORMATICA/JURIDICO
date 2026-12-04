import { ClipboardCheck } from "lucide-react";
import type { ReactElement } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { getChecklistProgress } from "@/features/analise-previdenciaria/types";
import type { ChecklistDocItem } from "@/features/analise-previdenciaria/types";

export interface PrevChecklistPanelProps {
  readonly analysisId: string;
  readonly checklist: ReadonlyArray<ChecklistDocItem>;
  readonly onToggleItem: (analysisId: string, docId: string) => void;
}

export function PrevChecklistPanel({
  analysisId,
  checklist,
  onToggleItem,
}: PrevChecklistPanelProps): ReactElement {
  const progress = getChecklistProgress(checklist);
  return (
    <div className="space-y-3 rounded-lg border p-3.5">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="flex items-center gap-1.5 font-semibold text-foreground">
          <ClipboardCheck size={14} />
          Checklist documental (memória local)
        </span>
        <span className="font-medium text-muted-foreground">
          {progress.completed} de {progress.total} ({progress.percentage}%)
        </span>
      </div>
      <Progress value={progress.percentage} aria-label="Progresso documental" />
      <div className="space-y-2">
        {checklist.map((doc) => {
          const checkboxId = `prev-doc-${analysisId}-${doc.id}`;
          return (
            <label
              key={doc.id}
              htmlFor={checkboxId}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-md border px-3 py-2 text-xs hover:bg-muted/40"
            >
              <span className="flex items-center gap-2.5">
                <Checkbox
                  id={checkboxId}
                  checked={doc.checked}
                  onCheckedChange={() => {
                    onToggleItem(analysisId, doc.id);
                  }}
                />
                <span className={doc.checked ? "line-through text-muted-foreground" : ""}>
                  {doc.label}
                </span>
              </span>
              <span className="text-[10px] text-muted-foreground">
                {doc.required ? "Obrigatório" : "Complementar"}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
