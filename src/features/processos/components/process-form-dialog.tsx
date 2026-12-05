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
<<<<<<< HEAD
import { buildInitialProcessFormValues } from "@/features/processos/process-form-helpers";
import type { LegalProcess, ProcessFormValues } from "@/features/processos/types";
import { formatCnjNumber, validateCnjNumber } from "@/features/shared/cnj";

export interface ProcessFormDialogProps {
  readonly open: boolean;
  readonly officeClients: ReadonlyArray<ClientProfile>;
  readonly editingProcess?: LegalProcess | undefined;
=======
import type { ProcessFormValues } from "@/features/processos/types";
import { formatCnjNumber, validateCnjNumber } from "@/features/shared/cnj";

function buildInitialProcessValues(
  officeClients: ReadonlyArray<ClientProfile>,
): ProcessFormValues {
  const firstClient = officeClients[0];
  return {
    cnjNumber: "",
    clientId: firstClient?.id ?? "",
    clientName: firstClient?.name ?? "Cliente fictício",
    area: firstClient?.area ?? "Direito bancário",
    subject: "",
    court: "1ª Vara Cível · Simulação",
    phase: "Inicial",
    status: "Em andamento",
    responsible: firstClient?.responsible ?? "Dra. Helena Vasconcelos",
  };
}

export interface ProcessFormDialogProps {
  readonly open: boolean;
  readonly officeClients: ReadonlyArray<ClientProfile>;
>>>>>>> feat/estrutura-e-telas-front
  readonly onOpenChange: (open: boolean) => void;
  readonly onSubmit: (values: ProcessFormValues) => void;
}

export function ProcessFormDialog({
  open,
  officeClients,
<<<<<<< HEAD
  editingProcess,
=======
>>>>>>> feat/estrutura-e-telas-front
  onOpenChange,
  onSubmit,
}: ProcessFormDialogProps): ReactElement {
  const [values, setValues] = useState<ProcessFormValues>(() =>
<<<<<<< HEAD
    buildInitialProcessFormValues(officeClients, editingProcess),
=======
    buildInitialProcessValues(officeClients),
>>>>>>> feat/estrutura-e-telas-front
  );
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (open) {
<<<<<<< HEAD
      setValues(buildInitialProcessFormValues(officeClients, editingProcess));
      setFormError("");
    }
  }, [open, officeClients, editingProcess]);

  const isCnjValid = validateCnjNumber(values.cnjNumber);
  const isUnchangedEditingCnj =
    editingProcess !== undefined &&
    values.cnjNumber.trim() === editingProcess.cnjNumber;
  const canSubmit = isCnjValid || isUnchangedEditingCnj;

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (!canSubmit) {
      setFormError("Não é possível salvar um processo com número CNJ inválido.");
      return;
    }
    if (values.subject.trim().length < 3 || values.opposingParty.trim().length < 2) {
      setFormError("Informe o assunto e a parte contrária do processo fictício.");
=======
      setValues(buildInitialProcessValues(officeClients));
      setFormError("");
    }
  }, [open, officeClients]);

  const isCnjValid = validateCnjNumber(values.cnjNumber);

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (!validateCnjNumber(values.cnjNumber)) {
      setFormError("Não é possível salvar um processo com número CNJ inválido.");
      return;
    }
    if (values.subject.trim().length < 3) {
      setFormError("Informe o assunto fictício do processo.");
>>>>>>> feat/estrutura-e-telas-front
      return;
    }
    onSubmit({
      ...values,
      cnjNumber: formatCnjNumber(values.cnjNumber),
<<<<<<< HEAD
      opposingParty: values.opposingParty.trim(),
      subject: values.subject.trim(),
      proceduralClass: values.proceduralClass.trim(),
      court: values.court.trim(),
      distributionDate: values.distributionDate.trim(),
      lastMovement: values.lastMovement.trim(),
=======
      subject: values.subject.trim(),
      court: values.court.trim(),
>>>>>>> feat/estrutura-e-telas-front
      responsible: values.responsible.trim(),
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
<<<<<<< HEAD
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {editingProcess === undefined ? "Novo processo" : "Editar processo"}
          </DialogTitle>
=======
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Novo processo</DialogTitle>
>>>>>>> feat/estrutura-e-telas-front
          <DialogDescription>
            Simulação em memória local com validação CNJ em tempo real. Nenhum dado é persistido.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-3">
          <ProcessFormFields
            values={values}
            officeClients={officeClients}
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

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onOpenChange(false);
              }}
            >
              Cancelar
            </Button>
<<<<<<< HEAD
            <Button type="submit" disabled={!canSubmit}>
              {editingProcess === undefined ? "Cadastrar em memória" : "Salvar alterações"}
=======
            <Button type="submit" disabled={!isCnjValid}>
              Cadastrar em memória
>>>>>>> feat/estrutura-e-telas-front
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
