import type { ReactElement } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ClientCepField } from "@/features/clientes/components/client-cep-field";
import type { ClientFormValues } from "@/features/clientes/types";

export interface ClientContactFieldsProps {
  readonly values: ClientFormValues;
  readonly onChange: (nextValues: ClientFormValues) => void;
}

export function ClientContactFields({
  values,
  onChange,
}: ClientContactFieldsProps): ReactElement {
  return (
    <div className="min-w-0 space-y-3 border-t border-border pt-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="client-email">E-mail</Label>
          <Input
            id="client-email"
            type="email"
            className="w-full min-w-0"
            value={values.email}
            placeholder="nome@exemplo.invalid"
            onChange={(event) => {
              onChange({ ...values, email: event.target.value });
            }}
          />
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="client-phone">Telefone</Label>
          <Input
            id="client-phone"
            className="w-full min-w-0"
            value={values.phone}
            placeholder="(11) 90000-0000"
            onChange={(event) => {
              onChange({ ...values, phone: event.target.value });
            }}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="client-whatsapp">WhatsApp</Label>
          <Input
            id="client-whatsapp"
            className="w-full min-w-0"
            value={values.whatsapp}
            placeholder="(11) 90000-0000"
            onChange={(event) => {
              onChange({ ...values, whatsapp: event.target.value });
            }}
          />
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="client-city">Cidade / UF</Label>
          <Input
            id="client-city"
            className="w-full min-w-0"
            value={values.city}
            onChange={(event) => {
              onChange({ ...values, city: event.target.value });
            }}
          />
        </div>
      </div>
      <ClientCepField values={values} onChange={onChange} />
      <div className="min-w-0 space-y-1.5">
        <Label htmlFor="client-address">Endereço completo (fictício)</Label>
        <Input
          id="client-address"
          className="w-full min-w-0"
          value={values.address}
          placeholder="Rua, número, bairro e CEP"
          onChange={(event) => {
            onChange({ ...values, address: event.target.value });
          }}
        />
      </div>
    </div>
  );
}
