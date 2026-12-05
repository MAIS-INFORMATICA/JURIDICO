import { ClipboardCheck, Plus } from "lucide-react";
import type { ReactElement, SyntheticEvent } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { getChecklistProgress } from "@/features/analise-previdenciaria/types";
import type {
  ChecklistDocItem,
  NewChecklistDocInput,
} from "@/features/analise-previdenciaria/types";

export interface PrevChecklistPanelProps {
  readonly analysisId: string;
  readonly checklist: ReadonlyArray<ChecklistDocItem>;
  readonly onToggleItem: (analysisId: string, docId: string) => void;
  readonly onAddItem: (analysisId: string, doc: NewChecklistDocInput) => void;
}

export function PrevChecklistPanel({
  analysisId,
  checklist,
  onToggleItem,
  onAddItem,
}: PrevChecklistPanelProps): ReactElement {
  const [newDocLabel, setNewDocLabel] = useState("");
  const [newDocRequired, setNewDocRequired] = useState(true);
  const [docError, setDocError] = useState("");
  const progress = getChecklistProgress(checklist);

  function handleAddDoc(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (newDocLabel.trim().length === 0) {
      setDocError("Informe o nome do documento para adicionar ao checklist.");
      return;
    }
    onAddItem(analysisId, { label: newDocLabel, required: newDocRequired });
    setNewDocLabel("");
    setNewDocRequired(true);
    setDocError("");
  }

  return (
    <div className="space-y-3 rounded-lg border p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="flex min-w-0 items-center gap-1.5 font-semibold text-foreground">
          <ClipboardCheck size={14} className="shrink-0" />
          <span className="min-w-0 break-words">Checklist documental (memória local)</span>
        </span>
        <span className="font-medium text-muted-foreground tabular-nums">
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
              className="flex cursor-pointer flex-wrap items-center justify-between gap-2 rounded-md border px-3 py-2 text-xs hover:bg-muted/40 sm:flex-nowrap sm:gap-3"
            >
              <span className="flex min-w-0 flex-1 items-start gap-2.5">
                <Checkbox
                  id={checkboxId}
                  checked={doc.checked}
                  className="mt-0.5 shrink-0"
                  onCheckedChange={() => {
                    onToggleItem(analysisId, doc.id);
                  }}
                />
                <span
                  className={`min-w-0 break-words ${doc.checked ? "line-through text-muted-foreground" : ""}`}
                >
                  {doc.label}
                </span>
              </span>
              <span className="shrink-0 text-[10px] text-muted-foreground">
                {doc.required ? "Obrigatório" : "Complementar"}
              </span>
            </label>
          );
        })}
      </div>

      <div className="space-y-2 border-t pt-2.5 text-xs">
        <form onSubmit={handleAddDoc} className="space-y-2">
          <Label htmlFor="prev-new-doc">Adicionar documento personalizado</Label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              id="prev-new-doc"
              value={newDocLabel}
              className="w-full min-w-0 flex-1"
              onChange={(event) => {
                setNewDocLabel(event.target.value);
                setDocError("");
              }}
              placeholder="Ex.: Perfil Profissiográfico complementar"
            />
            <Button type="submit" size="sm" variant="outline" className="w-full shrink-0 sm:w-auto">
              <Plus size={14} />
              Adicionar
            </Button>
          </div>
        </form>
        <label
          htmlFor="prev-new-doc-required"
          className="flex cursor-pointer items-center gap-2 text-[11px] text-muted-foreground"
        >
          <Checkbox
            id="prev-new-doc-required"
            checked={newDocRequired}
            onCheckedChange={(checked) => {
              setNewDocRequired(checked === true);
            }}
          />
          Documento obrigatório
        </label>
        {docError.length > 0 && <p className="font-medium text-destructive">{docError}</p>}
      </div>
    </div>
  );
}
