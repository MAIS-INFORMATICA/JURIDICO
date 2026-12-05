import { Plus } from "lucide-react";
import { useState } from "react";
import type { ReactElement, SyntheticEvent } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import type { ChecklistEntry } from "@/features/captacao/types";

export interface LeadDetailChecklistProps {
  readonly leadId: string;
  readonly checklist: ReadonlyArray<ChecklistEntry>;
  readonly onToggleChecklist: (leadId: string, itemId: string) => void;
  readonly onAddChecklistItem: (leadId: string, label: string) => void;
}

export function LeadDetailChecklist({
  leadId,
  checklist,
  onToggleChecklist,
  onAddChecklistItem,
}: LeadDetailChecklistProps): ReactElement {
  const [newItemLabel, setNewItemLabel] = useState("");

  function handleAddSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (newItemLabel.trim().length === 0) {
      return;
    }
    onAddChecklistItem(leadId, newItemLabel);
    setNewItemLabel("");
  }

  return (
    <div className="min-w-0">
      <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        Checklist de triagem
      </h3>
      <ul className="mt-2 space-y-2">
        {checklist.map((entry) => (
          <li
            key={entry.id}
            className="flex min-w-0 items-start gap-2.5 rounded-md border border-border px-3 py-2 text-xs"
          >
            <Checkbox
              id={`lead-check-${entry.id}`}
              checked={entry.done}
              className="mt-0.5 shrink-0"
              onCheckedChange={() => {
                onToggleChecklist(leadId, entry.id);
              }}
            />
            <label
              htmlFor={`lead-check-${entry.id}`}
              className={
                entry.done
                  ? "min-w-0 flex-1 cursor-pointer break-words text-muted-foreground line-through"
                  : "min-w-0 flex-1 cursor-pointer break-words text-foreground"
              }
            >
              {entry.label}
            </label>
          </li>
        ))}
      </ul>

      <form
        onSubmit={handleAddSubmit}
        className="mt-2.5 flex flex-col gap-2 sm:flex-row sm:items-center"
      >
        <Input
          aria-label="Novo item do checklist"
          placeholder="Novo item do checklist..."
          className="h-8 w-full min-w-0 text-xs"
          value={newItemLabel}
          onChange={(event) => {
            setNewItemLabel(event.target.value);
          }}
        />
        <Button
          type="submit"
          size="sm"
          variant="outline"
          className="h-8 w-full shrink-0 text-xs sm:w-auto"
        >
          <Plus size={13} />
          Adicionar item
        </Button>
      </form>
    </div>
  );
}
