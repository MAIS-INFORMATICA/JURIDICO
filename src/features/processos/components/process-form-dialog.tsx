import { useEffect, useState } from "react";
import type { ReactElement, SyntheticEvent } from "react";
import type { ClientProfile } from "@/features/clientes/types";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ProcessFormFields } from "@/features/processos/components/process-form-fields";
import { buildInitialProcessFormValues } from "@/features/processos/process-form-helpers";
import type { LegalProcess, ProcessFormValues } from "@/features/processos/types";
import { formatCnjNumber, validateCnjNumber } from "@/features/shared/cnj";

export interface ProcessFormDialogProps {
  readonly open: boolean;
  readonly officeClients: ReadonlyArray<ClientProfile>;
  readonly editingProcess?: LegalProcess | undefined;
  readonly preferredClientId?: string | undefined;
  readonly onOpenChange: (open: boolean) => void;
  readonly onSubmit: (values: ProcessFormValues) => void;
}

export function ProcessFormDialog({
  open,
  officeClients,
  editingProcess,
  preferredClientId,
  onOpenChange,
  onSubmit,
}: ProcessFormDialogProps): ReactElement {
  const [values, setValues] = useState<ProcessFormValues>(() =>
    buildInitialProcessFormValues(officeClients, editingProcess, preferredClientId),
  );
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (open) {
      setValues(buildInitialProcessFormValues(officeClients, editingProcess, preferredClientId));
      setFormError("");
    }
  }, [open, officeClients, editingProcess, preferredClientId]);

  const hasSelectedClient =
    values.clientId.trim().length > 0 &&
    (editingProcess !== undefined || officeClients.some((client) => client.id === values.clientId));
  const clientLinkMissing =
    editingProcess === undefined &&
    preferredClientId !== undefined &&
    !officeClients.some((client) => client.id === preferredClientId);
  const isCnjValid = validateCnjNumber(values.cnjNumber);
  const isUnchangedEditingCnj =
    editingProcess !== undefined &&
    values.cnjNumber.trim() === editingProcess.cnjNumber;
  const canSubmit = hasSelectedClient && (isCnjValid || isUnchangedEditingCnj);

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (!hasSelectedClient) {
      setFormError("Selecione explicitamente um cliente do escritório ativo antes de salvar.");
      return;
    }
    if (!canSubmit) {
      setFormError("Não é possível salvar um processo com número CNJ inválido.");
      return;
    }
    if (values.subject.trim().length < 3 || values.opposingParty.trim().length < 2) {
      setFormError("Informe o assunto e a parte contrária do processo fictício.");
      return;
    }
    onSubmit({
      ...values,
      cnjNumber: formatCnjNumber(values.cnjNumber),
      opposingParty: values.opposingParty.trim(),
      subject: values.subject.trim(),
      proceduralClass: values.proceduralClass.trim(),
      court: values.court.trim(),
      distributionDate: values.distributionDate.trim(),
      lastMovement: values.lastMovement.trim(),
      responsible: values.responsible.trim(),
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] w-[calc(100vw-1rem)] max-w-2xl overflow-y-auto p-4 sm:p-6">
        <DialogHeader className="pr-6 text-left">
          <DialogTitle>
            {editingProcess === undefined ? "Novo processo" : "Editar processo"}
          </DialogTitle>
          <DialogDescription>
            Simulação em memória local com validação CNJ em tempo real. Nenhum dado é persistido.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-3">
          <ProcessFormFields
            values={values}
            officeClients={officeClients}
            clientLinkMissing={clientLinkMissing}
            onChange={(nextValues) => {
              setValues(nextValues);
              setFormError("");
            }}
          />

          {formError.length > 0 && (
            <p role="alert" className="text-xs font-medium text-destructive">
              {formError}
            </p>
          )}

          <DialogFooter className="flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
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
            <Button type="submit" className="w-full sm:w-auto" disabled={!canSubmit}>
              {editingProcess === undefined ? "Cadastrar em memória" : "Salvar alterações"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
