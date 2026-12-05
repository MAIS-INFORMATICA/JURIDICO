import type { ReactElement, SyntheticEvent } from "react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PrevFormFields } from "@/features/analise-previdenciaria/components/prev-form-fields";
import {
  buildPrevFormValues,
  validatePrevForm,
} from "@/features/analise-previdenciaria/prev-validation";
import type { RawPrevFormValues } from "@/features/analise-previdenciaria/prev-validation";
import type { NewPrevAnalysisInput, PrevAnalysis } from "@/features/analise-previdenciaria/types";

export interface PrevFormDialogProps {
  readonly open: boolean;
  readonly editingAnalysis: PrevAnalysis | null;
  readonly onOpenChange: (open: boolean) => void;
  readonly onSubmit: (input: NewPrevAnalysisInput) => void;
}

export function PrevFormDialog({
  open,
  editingAnalysis,
  onOpenChange,
  onSubmit,
}: PrevFormDialogProps): ReactElement {
  const [values, setValues] = useState<RawPrevFormValues>(() =>
    buildPrevFormValues(editingAnalysis),
  );
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (open) {
      setValues(buildPrevFormValues(editingAnalysis));
      setErrorMessage("");
    }
  }, [open, editingAnalysis]);

  function handleFieldChange<K extends keyof RawPrevFormValues>(
    field: K,
    value: RawPrevFormValues[K],
  ): void {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const result = validatePrevForm(values);
    if ("error" in result) {
      setErrorMessage(result.error);
      return;
    }
    onSubmit(result.input);
    onOpenChange(false);
  }

  const isEditing = editingAnalysis !== null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] w-[calc(100vw-1rem)] max-w-2xl overflow-y-auto p-4 sm:p-6">
        <DialogHeader className="text-left">
          <DialogTitle>
            {isEditing ? "Editar análise previdenciária" : "Nova análise previdenciária fictícia"}
          </DialogTitle>
          <DialogDescription>
            Simulação em memória local, sem consulta a API do INSS/CNIS e sem persistência em
            servidor.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-3">
          <PrevFormFields values={values} onFieldChange={handleFieldChange} />
          {errorMessage.length > 0 && (
            <p className="text-xs font-medium text-destructive">{errorMessage}</p>
          )}
          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              className="w-full sm:w-auto"
              onClick={() => {
                onOpenChange(false);
              }}
            >
              Cancelar
            </Button>
            <Button type="submit" className="w-full sm:w-auto">
              {isEditing ? "Salvar alterações" : "Salvar análise"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
