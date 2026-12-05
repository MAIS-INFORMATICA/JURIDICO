import type { ReactElement } from "react";
<<<<<<< HEAD
import { ClientContactFields } from "@/features/clientes/components/client-contact-fields";
import { ClientIdentityFields } from "@/features/clientes/components/client-identity-fields";
import { ClientOfficeFields } from "@/features/clientes/components/client-office-fields";
import type { ClientFormValues } from "@/features/clientes/types";
=======
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { ClientFormValues, ClientPersonType, ClientStatus } from "@/features/clientes/types";
import type { AreaJuridica } from "@/features/shared/types";

const PERSON_TYPES: ReadonlyArray<ClientPersonType> = ["Pessoa Física", "Pessoa Jurídica"];
const AREA_OPTIONS: ReadonlyArray<AreaJuridica> = ["Direito bancário", "Direito previdenciário"];
const STATUS_OPTIONS: ReadonlyArray<ClientStatus> = ["Ativo", "Em triagem", "Inativo"];
>>>>>>> feat/estrutura-e-telas-front

export interface ClientFormFieldsProps {
  readonly values: ClientFormValues;
  readonly onChange: (nextValues: ClientFormValues) => void;
}

export function ClientFormFields({ values, onChange }: ClientFormFieldsProps): ReactElement {
  return (
<<<<<<< HEAD
    <div className="space-y-3">
      <ClientIdentityFields values={values} onChange={onChange} />
      <ClientContactFields values={values} onChange={onChange} />
      <ClientOfficeFields values={values} onChange={onChange} />
    </div>
=======
    <>
      <div className="space-y-1.5">
        <Label htmlFor="client-name">Nome completo ou razão social</Label>
        <Input
          id="client-name"
          value={values.name}
          placeholder="Ex.: Juliana Ferreira Lima"
          onChange={(event) => {
            onChange({ ...values, name: event.target.value });
          }}
        />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>Tipo</Label>
          <Select
            value={values.personType}
            onValueChange={(value) => {
              const matched = PERSON_TYPES.find((item) => item === value);
              if (matched !== undefined) {
                onChange({ ...values, personType: matched });
              }
            }}
          >
            <SelectTrigger aria-label="Tipo de pessoa"><SelectValue /></SelectTrigger>
            <SelectContent>
              {PERSON_TYPES.map((item) => (<SelectItem key={item} value={item}>{item}</SelectItem>))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="client-doc">CPF/CNPJ mascarado (fictício)</Label>
          <Input
            id="client-doc"
            value={values.maskedDocument}
            onChange={(event) => {
              onChange({ ...values, maskedDocument: event.target.value });
            }}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>Área jurídica</Label>
          <Select
            value={values.area}
            onValueChange={(value) => {
              const matched = AREA_OPTIONS.find((item) => item === value);
              if (matched !== undefined) {
                onChange({ ...values, area: matched });
              }
            }}
          >
            <SelectTrigger aria-label="Área jurídica do cliente"><SelectValue /></SelectTrigger>
            <SelectContent>
              {AREA_OPTIONS.map((item) => (<SelectItem key={item} value={item}>{item}</SelectItem>))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Status</Label>
          <Select
            value={values.status}
            onValueChange={(value) => {
              const matched = STATUS_OPTIONS.find((item) => item === value);
              if (matched !== undefined) {
                onChange({ ...values, status: matched });
              }
            }}
          >
            <SelectTrigger aria-label="Status do cliente"><SelectValue /></SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((item) => (<SelectItem key={item} value={item}>{item}</SelectItem>))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="client-city">Cidade / UF</Label>
          <Input
            id="client-city"
            value={values.city}
            onChange={(event) => {
              onChange({ ...values, city: event.target.value });
            }}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="client-responsible">Responsável</Label>
          <Input
            id="client-responsible"
            value={values.responsible}
            onChange={(event) => {
              onChange({ ...values, responsible: event.target.value });
            }}
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="client-notes">Observações</Label>
        <Textarea
          id="client-notes"
          rows={2}
          value={values.notes}
          onChange={(event) => {
            onChange({ ...values, notes: event.target.value });
          }}
        />
      </div>
    </>
>>>>>>> feat/estrutura-e-telas-front
  );
}
