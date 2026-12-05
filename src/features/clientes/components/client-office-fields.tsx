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
import { Textarea } from "@/components/ui/textarea";
import type {
  ClientFormValues,
  ClientStatus,
  PowerOfAttorneyStatus,
} from "@/features/clientes/types";
import type { AreaJuridica } from "@/features/shared/types";

const AREA_OPTIONS: ReadonlyArray<AreaJuridica> = ["Direito bancário", "Direito previdenciário"];
const STATUS_OPTIONS: ReadonlyArray<ClientStatus> = ["Ativo", "Em triagem", "Inativo"];
const POA_OPTIONS: ReadonlyArray<PowerOfAttorneyStatus> = ["Assinada", "Pendente", "Em revisão"];

export interface ClientOfficeFieldsProps {
  readonly values: ClientFormValues;
  readonly onChange: (nextValues: ClientFormValues) => void;
}

export function ClientOfficeFields({ values, onChange }: ClientOfficeFieldsProps): ReactElement {
  return (
    <div className="min-w-0 space-y-3 border-t border-border pt-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
        <div className="min-w-0 space-y-1.5">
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
            <SelectTrigger aria-label="Área jurídica do cliente" className="w-full min-w-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {AREA_OPTIONS.map((item) => (
                <SelectItem key={item} value={item}>{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="min-w-0 space-y-1.5">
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
            <SelectTrigger aria-label="Status do cliente" className="w-full min-w-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map((item) => (
                <SelectItem key={item} value={item}>{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="min-w-0 space-y-1.5 sm:col-span-2 md:col-span-1">
          <Label>Procuração / Contrato</Label>
          <Select
            value={values.powerOfAttorneyStatus}
            onValueChange={(value) => {
              const matched = POA_OPTIONS.find((item) => item === value);
              if (matched !== undefined) {
                onChange({ ...values, powerOfAttorneyStatus: matched });
              }
            }}
          >
            <SelectTrigger aria-label="Status da procuração" className="w-full min-w-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {POA_OPTIONS.map((item) => (
                <SelectItem key={item} value={item}>{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="client-origin">Origem do cliente</Label>
          <Input
            id="client-origin"
            className="w-full min-w-0"
            value={values.originChannel}
            placeholder="Ex.: Indicação, WhatsApp, Site"
            onChange={(event) => {
              onChange({ ...values, originChannel: event.target.value });
            }}
          />
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="client-responsible">Responsável</Label>
          <Input
            id="client-responsible"
            className="w-full min-w-0"
            value={values.responsible}
            onChange={(event) => {
              onChange({ ...values, responsible: event.target.value });
            }}
          />
        </div>
      </div>
      <div className="min-w-0 space-y-1.5">
        <Label htmlFor="client-notes">Observações</Label>
        <Textarea
          id="client-notes"
          rows={2}
          className="w-full min-w-0"
          value={values.notes}
          onChange={(event) => {
            onChange({ ...values, notes: event.target.value });
          }}
        />
      </div>
    </div>
  );
}
