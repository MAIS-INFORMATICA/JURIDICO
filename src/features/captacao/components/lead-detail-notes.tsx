import { MessageSquarePlus } from "lucide-react";
import { useState } from "react";
import type { ReactElement, SyntheticEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { LeadNoteEntry } from "@/features/captacao/types";

export interface LeadDetailNotesProps {
  readonly leadId: string;
  readonly defaultAuthor: string;
  readonly notesHistory: ReadonlyArray<LeadNoteEntry>;
  readonly onAddNote: (leadId: string, text: string, author: string) => void;
}

export function LeadDetailNotes({
  leadId,
  defaultAuthor,
  notesHistory,
  onAddNote,
}: LeadDetailNotesProps): ReactElement {
  const [author, setAuthor] = useState(defaultAuthor);
  const [noteText, setNoteText] = useState("");

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (noteText.trim().length === 0) {
      return;
    }
    onAddNote(leadId, noteText, author);
    setNoteText("");
  }

  return (
    <div className="min-w-0 space-y-3">
      <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        Histórico de atendimento
      </h3>

      <form onSubmit={handleSubmit} className="space-y-2 rounded-lg border border-border p-3">
        <Input
          aria-label="Autor da anotação"
          placeholder="Responsável pela anotação"
          className="h-8 w-full min-w-0 text-xs"
          value={author}
          onChange={(event) => {
            setAuthor(event.target.value);
          }}
        />
        <Textarea
          aria-label="Nova anotação de atendimento"
          rows={2}
          placeholder="Registrar contato, retorno ou pendência..."
          className="w-full min-w-0 text-xs"
          value={noteText}
          onChange={(event) => {
            setNoteText(event.target.value);
          }}
        />
        <Button type="submit" size="sm" variant="secondary" className="h-8 w-full text-xs sm:w-auto">
          <MessageSquarePlus size={13} />
          Registrar anotação
        </Button>
      </form>

      <ul className="space-y-2">
        {notesHistory.map((note) => (
          <li
            key={note.id}
            className="min-w-0 rounded-lg border border-border bg-muted/25 p-3 text-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="min-w-0 break-words font-semibold text-foreground">
                {note.author}
              </span>
              <span className="shrink-0 text-[11px] text-muted-foreground">{note.dateLabel}</span>
            </div>
            <p className="mt-1 break-words text-muted-foreground">{note.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
