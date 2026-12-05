<<<<<<< HEAD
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
=======
import { ClipboardCheck } from "lucide-react";
import type { ReactElement } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { getChecklistProgress } from "@/features/analise-previdenciaria/types";
import type { ChecklistDocItem } from "@/features/analise-previdenciaria/types";
>>>>>>> feat/estrutura-e-telas-front

export interface PrevChecklistPanelProps {
  readonly analysisId: string;
  readonly checklist: ReadonlyArray<ChecklistDocItem>;
  readonly onToggleItem: (analysisId: string, docId: string) => void;
<<<<<<< HEAD
  readonly onAddItem: (analysisId: string, doc: NewChecklistDocInput) => void;
=======
>>>>>>> feat/estrutura-e-telas-front
}

export function PrevChecklistPanel({
  analysisId,
  checklist,
  onToggleItem,
<<<<<<< HEAD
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

=======
}: PrevChecklistPanelProps): ReactElement {
  const progress = getChecklistProgress(checklist);
>>>>>>> feat/estrutura-e-telas-front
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
<<<<<<< HEAD

      <div className="space-y-2 border-t pt-2.5 text-xs">
        <form onSubmit={handleAddDoc} className="space-y-2">
          <Label htmlFor="prev-new-doc">Adicionar documento personalizado</Label>
          <div className="flex gap-2">
            <Input
              id="prev-new-doc"
              value={newDocLabel}
              onChange={(event) => {
                setNewDocLabel(event.target.value);
                setDocError("");
              }}
              placeholder="Ex.: Perfil Profissiográfico complementar"
            />
            <Button type="submit" size="sm" variant="outline">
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
=======
>>>>>>> feat/estrutura-e-telas-front
    </div>
  );
}
