import type { ReactElement } from "react";
import { ClientContactFields } from "@/features/clientes/components/client-contact-fields";
import { ClientIdentityFields } from "@/features/clientes/components/client-identity-fields";
import { ClientOfficeFields } from "@/features/clientes/components/client-office-fields";
import type { ClientFormValues } from "@/features/clientes/types";

export interface ClientFormFieldsProps {
  readonly values: ClientFormValues;
  readonly onChange: (nextValues: ClientFormValues) => void;
}

export function ClientFormFields({ values, onChange }: ClientFormFieldsProps): ReactElement {
  return (
    <div className="space-y-3">
      <ClientIdentityFields values={values} onChange={onChange} />
      <ClientContactFields values={values} onChange={onChange} />
      <ClientOfficeFields values={values} onChange={onChange} />
    </div>
  );
}
