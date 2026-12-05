import { useState } from "react";
import type { ReactElement, SyntheticEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { NewDeadlineInput } from "@/features/processos/types";

export interface ProcessDeadlineFormProps {
  readonly onCancel: () => void;
  readonly onSubmit: (input: NewDeadlineInput) => void;
}

export function ProcessDeadlineForm({
  onCancel,
  onSubmit,
}: ProcessDeadlineFormProps): ReactElement {
  const [type, setType] = useState("Manifestação");
  const [dateLabel, setDateLabel] = useState("12/12/2026");
  const [time, setTime] = useState("14:00");
  const [description, setDescription] = useState("");
  const [fatal, setFatal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (type.trim().length < 2 || dateLabel.trim().length < 4 || description.trim().length < 3) {
      setErrorMessage("Informe tipo, data e descrição do prazo vinculado.");
      return;
    }
    onSubmit({
      type: type.trim(),
      dateLabel: dateLabel.trim(),
      time: time.trim(),
      description: description.trim(),
      fatal,
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Formulário de novo prazo vinculado"
      className="space-y-3 rounded-lg border border-border bg-muted/25 p-3.5"
    >
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div className="min-w-0 space-y-1 sm:col-span-2">
          <Label htmlFor="deadline-type">Tipo do prazo</Label>
          <Input
            id="deadline-type"
            className="w-full min-w-0"
            value={type}
            onChange={(event) => {
              setType(event.target.value);
              setErrorMessage("");
            }}
          />
        </div>
        <div className="min-w-0 space-y-1">
          <Label htmlFor="deadline-date">Data</Label>
          <Input
            id="deadline-date"
            className="w-full min-w-0 tabular-nums"
            value={dateLabel}
            placeholder="DD/MM/AAAA"
            onChange={(event) => {
              setDateLabel(event.target.value);
              setErrorMessage("");
            }}
          />
        </div>
        <div className="min-w-0 space-y-1">
          <Label htmlFor="deadline-time">Horário</Label>
          <Input
            id="deadline-time"
            className="w-full min-w-0 tabular-nums"
            value={time}
            placeholder="HH:MM"
            onChange={(event) => {
              setTime(event.target.value);
            }}
          />
        </div>
      </div>

      <div className="min-w-0 space-y-1">
        <Label htmlFor="deadline-description">Descrição</Label>
        <Textarea
          id="deadline-description"
          className="w-full min-w-0"
          rows={2}
          value={description}
          placeholder="Ex.: Protocolo de memorial demonstrativo"
          onChange={(event) => {
            setDescription(event.target.value);
            setErrorMessage("");
          }}
        />
      </div>

      <label
        htmlFor="deadline-fatal"
        className="flex cursor-pointer items-center gap-2 text-xs font-medium text-foreground"
      >
        <input
          id="deadline-fatal"
          type="checkbox"
          checked={fatal}
          onChange={(event) => {
            setFatal(event.target.checked);
          }}
          className="h-4 w-4 shrink-0 cursor-pointer rounded border-input accent-primary"
        />
        <span>Prazo fatal</span>
      </label>

      {errorMessage.length > 0 && (
        <p role="alert" className="text-xs font-medium text-destructive">
          {errorMessage}
        </p>
      )}

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="outline" size="sm" className="w-full sm:w-auto" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" size="sm" className="w-full sm:w-auto">
          Salvar prazo
        </Button>
      </div>
    </form>
  );
}
