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
import { ContractFormFields } from "@/features/analise-contratos/components/contract-form-fields";
import { buildContractFormValues } from "@/features/analise-contratos/contract-form-defaults";
import type { RawContractFormValues } from "@/features/analise-contratos/contract-form-defaults";
import { validateContractForm } from "@/features/analise-contratos/contract-validation";
import type {
  ContractAnalysis,
  NewContractSimulationInput,
} from "@/features/analise-contratos/types";

export interface ContractFormDialogProps {
  readonly open: boolean;
  readonly editingAnalysis: ContractAnalysis | null;
  readonly onOpenChange: (open: boolean) => void;
  readonly onSubmit: (input: NewContractSimulationInput) => void;
}

export function ContractFormDialog({
  open,
  editingAnalysis,
  onOpenChange,
  onSubmit,
}: ContractFormDialogProps): ReactElement {
  const [values, setValues] = useState<RawContractFormValues>(() =>
    buildContractFormValues(editingAnalysis),
  );
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (open) {
      setValues(buildContractFormValues(editingAnalysis));
      setErrorMessage("");
    }
  }, [open, editingAnalysis]);

  function handleFieldChange<K extends keyof RawContractFormValues>(
    field: K,
    value: RawContractFormValues[K],
  ): void {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const result = validateContractForm(values);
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
            {isEditing ? "Editar simulação contratual" : "Nova simulação contratual fictícia"}
          </DialogTitle>
          <DialogDescription>
            Registro apenas em memória local, sem IA externa, sem API Bacen e sem persistência em
            servidor.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-3">
          <ContractFormFields values={values} onFieldChange={handleFieldChange} />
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
              {isEditing ? "Salvar alterações" : "Salvar simulação"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
