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
<<<<<<< HEAD
import { buildInitialClientFormValues } from "@/features/clientes/client-helpers";
import { ClientFormFields } from "@/features/clientes/components/client-form-fields";
import type { ClientFormValues, ClientProfile } from "@/features/clientes/types";

=======
import { ClientFormFields } from "@/features/clientes/components/client-form-fields";
import type { ClientFormValues, ClientProfile } from "@/features/clientes/types";

function buildInitialValues(client: ClientProfile | undefined): ClientFormValues {
  if (client !== undefined) {
    return {
      name: client.name,
      personType: client.personType,
      maskedDocument: client.maskedDocument,
      email: client.email,
      phone: client.phone,
      city: client.city,
      area: client.area,
      status: client.status,
      responsible: client.responsible,
      notes: client.notes,
    };
  }
  return {
    name: "",
    personType: "Pessoa Física",
    maskedDocument: "***.000.000-**",
    email: "contato.ficticio@exemplo.invalid",
    phone: "(11) 90000-0000",
    city: "São Paulo · SP",
    area: "Direito bancário",
    status: "Em triagem",
    responsible: "Dra. Helena Vasconcelos",
    notes: "Cadastro demonstrativo criado em memória local.",
  };
}

>>>>>>> feat/estrutura-e-telas-front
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
<<<<<<< HEAD
  const [values, setValues] = useState<ClientFormValues>(() =>
    buildInitialClientFormValues(editingClient),
  );
=======
  const [values, setValues] = useState<ClientFormValues>(() => buildInitialValues(editingClient));
>>>>>>> feat/estrutura-e-telas-front
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (open) {
<<<<<<< HEAD
      setValues(buildInitialClientFormValues(editingClient));
=======
      setValues(buildInitialValues(editingClient));
>>>>>>> feat/estrutura-e-telas-front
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
<<<<<<< HEAD
      rgOrIe: values.rgOrIe.trim(),
      birthOrFoundationDate: values.birthOrFoundationDate.trim(),
      professionOrSegment: values.professionOrSegment.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      whatsapp: values.whatsapp.trim(),
      city: values.city.trim(),
      address: values.address.trim(),
      originChannel: values.originChannel.trim(),
=======
      email: values.email.trim(),
      phone: values.phone.trim(),
      city: values.city.trim(),
>>>>>>> feat/estrutura-e-telas-front
      responsible: values.responsible.trim(),
      notes: values.notes.trim(),
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
<<<<<<< HEAD
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
=======
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
>>>>>>> feat/estrutura-e-telas-front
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
