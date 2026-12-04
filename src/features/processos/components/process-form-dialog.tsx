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
  readonly onOpenChange: (open: boolean) => void;
  readonly onSubmit: (values: ProcessFormValues) => void;
}

export function ProcessFormDialog({
  open,
  officeClients,
  onOpenChange,
  onSubmit,
}: ProcessFormDialogProps): ReactElement {
  const [values, setValues] = useState<ProcessFormValues>(() =>
    buildInitialProcessValues(officeClients),
  );
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (open) {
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
      return;
    }
    onSubmit({
      ...values,
      cnjNumber: formatCnjNumber(values.cnjNumber),
      subject: values.subject.trim(),
      court: values.court.trim(),
      responsible: values.responsible.trim(),
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Novo processo</DialogTitle>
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
            <Button type="submit" disabled={!isCnjValid}>
              Cadastrar em memória
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
