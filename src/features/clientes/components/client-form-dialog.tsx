import { useEffect, useState } from "react";
import type { ReactElement, SyntheticEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { buildInitialClientFormValues } from "@/features/clientes/client-helpers";
import { ClientFormFields } from "@/features/clientes/components/client-form-fields";
import type { ClientFormValues, ClientProfile } from "@/features/clientes/types";

export interface ClientFormDialogProps {
  readonly open: boolean;
  readonly editingClient: ClientProfile | undefined;
  readonly onOpenChange: (open: boolean) => void;
  readonly onSubmit: (values: ClientFormValues) => void;
}

export function ClientFormDialog({
  open,
  editingClient,
  onOpenChange,
  onSubmit,
}: ClientFormDialogProps): ReactElement {
  const [values, setValues] = useState<ClientFormValues>(() =>
    buildInitialClientFormValues(editingClient),
  );
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (open) {
      setValues(buildInitialClientFormValues(editingClient));
      setErrorMessage("");
    }
  }, [open, editingClient]);

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (values.name.trim().length < 3 || values.responsible.trim().length < 3) {
      setErrorMessage("Informe ao menos o nome do cliente e o responsável fictício.");
      return;
    }
    onSubmit({
      ...values,
      name: values.name.trim(),
      maskedDocument: values.maskedDocument.trim(),
      rgOrIe: values.rgOrIe.trim(),
      birthOrFoundationDate: values.birthOrFoundationDate.trim(),
      professionOrSegment: values.professionOrSegment.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      whatsapp: values.whatsapp.trim(),
      city: values.city.trim(),
      address: values.address.trim(),
      originChannel: values.originChannel.trim(),
      responsible: values.responsible.trim(),
      notes: values.notes.trim(),
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {editingClient === undefined ? "Novo cliente" : "Editar cliente"}
          </DialogTitle>
          <DialogDescription>
            Simulação em memória local: nenhuma informação é salva em servidor ou banco de dados.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-3">
          <ClientFormFields values={values} onChange={setValues} />

          {errorMessage.length > 0 && (
            <p role="alert" className="text-xs font-medium text-destructive">
              {errorMessage}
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
            <Button type="submit">
              {editingClient === undefined ? "Cadastrar em memória" : "Salvar alterações"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
