import type { ReactElement } from "react";
import type { ClientProfile } from "@/features/clientes/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProcessCnjField } from "@/features/processos/components/process-cnj-field";
import { ProcessCourtSelects } from "@/features/processos/components/process-court-selects";
import { ProcessLegalFields } from "@/features/processos/components/process-legal-fields";
import { ProcessSelectFields } from "@/features/processos/components/process-select-fields";
import type { ProcessFormValues } from "@/features/processos/types";

export interface ProcessFormFieldsProps {
  readonly values: ProcessFormValues;
  readonly officeClients: ReadonlyArray<ClientProfile>;
  readonly clientLinkMissing?: boolean | undefined;
  readonly onChange: (nextValues: ProcessFormValues) => void;
}

export function ProcessFormFields({
  values,
  officeClients,
  clientLinkMissing,
  onChange,
}: ProcessFormFieldsProps): ReactElement {
  return (
    <div className="space-y-3">
      <ProcessCnjField
        value={values.cnjNumber}
        onChange={(nextCnj) => {
          onChange({ ...values, cnjNumber: nextCnj });
        }}
      />
      <div className="min-w-0 space-y-1.5">
        <Label>Cliente vinculado (fictício)</Label>
        <Select
          value={values.clientId}
          onValueChange={(value) => {
            const matched = officeClients.find((item) => item.id === value);
            if (matched !== undefined) {
              onChange({ ...values, clientId: matched.id, clientName: matched.name });
            }
          }}
        >
          <SelectTrigger aria-label="Cliente vinculado" className="w-full min-w-0">
            <SelectValue placeholder="Selecione um cliente" />
          </SelectTrigger>
          <SelectContent>
            {officeClients.map((client) => (
              <SelectItem key={client.id} value={client.id}>{client.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {values.clientId.trim().length === 0 && (
          <p role="alert" className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
            {clientLinkMissing === true
              ? "Vínculo não encontrado no escritório ativo — selecione manualmente o cliente antes de salvar."
              : "Seleção explícita do cliente é obrigatória antes de salvar."}
          </p>
        )}
      </div>
      <div className="min-w-0 space-y-1.5">
        <Label htmlFor="process-subject">Assunto</Label>
        <Input
          id="process-subject"
          className="w-full min-w-0"
          value={values.subject}
          placeholder="Ex.: Revisão de contrato bancário"
          onChange={(event) => {
            onChange({ ...values, subject: event.target.value });
          }}
        />
      </div>
      <ProcessSelectFields values={values} onChange={onChange} />
      <ProcessCourtSelects values={values} onChange={onChange} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="process-court">Vara / Comarca (fictícia)</Label>
          <Input
            id="process-court"
            className="w-full min-w-0"
            value={values.court}
            onChange={(event) => {
              onChange({ ...values, court: event.target.value });
            }}
          />
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="process-responsible">Responsável</Label>
          <Input
            id="process-responsible"
            className="w-full min-w-0"
            value={values.responsible}
            onChange={(event) => {
              onChange({ ...values, responsible: event.target.value });
            }}
          />
        </div>
      </div>
      <ProcessLegalFields values={values} onChange={onChange} />
    </div>
  );
}
