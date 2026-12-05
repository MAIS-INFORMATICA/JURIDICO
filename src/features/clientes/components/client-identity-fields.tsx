import type { ReactElement } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type {
  ClientFormValues,
  ClientMaritalStatus,
  ClientPersonType,
} from "@/features/clientes/types";

const PERSON_TYPES: ReadonlyArray<ClientPersonType> = ["Pessoa Física", "Pessoa Jurídica"];
const MARITAL_OPTIONS: ReadonlyArray<ClientMaritalStatus> = [
  "Solteiro(a)",
  "Casado(a)",
  "Divorciado(a)",
  "Viúvo(a)",
  "União estável",
  "Não aplicável",
];

export interface ClientIdentityFieldsProps {
  readonly values: ClientFormValues;
  readonly onChange: (nextValues: ClientFormValues) => void;
}

export function ClientIdentityFields({
  values,
  onChange,
}: ClientIdentityFieldsProps): ReactElement {
  return (
    <div className="min-w-0 space-y-3">
      <div className="min-w-0 space-y-1.5">
        <Label htmlFor="client-name">Nome completo ou razão social</Label>
        <Input
          id="client-name"
          className="w-full min-w-0"
          value={values.name}
          placeholder="Ex.: Juliana Ferreira Lima"
          onChange={(event) => {
            onChange({ ...values, name: event.target.value });
          }}
        />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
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
            <SelectTrigger aria-label="Tipo de pessoa" className="w-full min-w-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PERSON_TYPES.map((item) => (
                <SelectItem key={item} value={item}>{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="client-doc">CPF/CNPJ mascarado (fictício)</Label>
          <Input
            id="client-doc"
            className="w-full min-w-0"
            value={values.maskedDocument}
            onChange={(event) => {
              onChange({ ...values, maskedDocument: event.target.value });
            }}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="client-rg-ie">RG / Inscrição Estadual (sintético)</Label>
          <Input
            id="client-rg-ie"
            className="w-full min-w-0"
            value={values.rgOrIe}
            onChange={(event) => {
              onChange({ ...values, rgOrIe: event.target.value });
            }}
          />
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="client-birth-date">Data de nascimento / constituição</Label>
          <Input
            id="client-birth-date"
            className="w-full min-w-0"
            value={values.birthOrFoundationDate}
            placeholder="DD/MM/AAAA"
            onChange={(event) => {
              onChange({ ...values, birthOrFoundationDate: event.target.value });
            }}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label>Estado civil</Label>
          <Select
            value={values.maritalStatus}
            onValueChange={(value) => {
              const matched = MARITAL_OPTIONS.find((item) => item === value);
              if (matched !== undefined) {
                onChange({ ...values, maritalStatus: matched });
              }
            }}
          >
            <SelectTrigger aria-label="Estado civil" className="w-full min-w-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {MARITAL_OPTIONS.map((item) => (
                <SelectItem key={item} value={item}>{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="client-profession">Profissão / Ramo de atuação</Label>
          <Input
            id="client-profession"
            className="w-full min-w-0"
            value={values.professionOrSegment}
            onChange={(event) => {
              onChange({ ...values, professionOrSegment: event.target.value });
            }}
          />
        </div>
      </div>
    </div>
  );
}
