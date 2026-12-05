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
<<<<<<< HEAD
import { ProcessCourtSelects } from "@/features/processos/components/process-court-selects";
import { ProcessLegalFields } from "@/features/processos/components/process-legal-fields";
=======
>>>>>>> feat/estrutura-e-telas-front
import { ProcessSelectFields } from "@/features/processos/components/process-select-fields";
import type { ProcessFormValues } from "@/features/processos/types";

export interface ProcessFormFieldsProps {
  readonly values: ProcessFormValues;
  readonly officeClients: ReadonlyArray<ClientProfile>;
  readonly onChange: (nextValues: ProcessFormValues) => void;
}

export function ProcessFormFields({
  values,
  officeClients,
  onChange,
}: ProcessFormFieldsProps): ReactElement {
  return (
<<<<<<< HEAD
    <div className="space-y-3">
=======
    <>
>>>>>>> feat/estrutura-e-telas-front
      <ProcessCnjField
        value={values.cnjNumber}
        onChange={(nextCnj) => {
          onChange({ ...values, cnjNumber: nextCnj });
        }}
      />
      <div className="space-y-1.5">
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
          <SelectTrigger aria-label="Cliente vinculado">
            <SelectValue placeholder="Selecione um cliente" />
          </SelectTrigger>
          <SelectContent>
            {officeClients.map((client) => (
              <SelectItem key={client.id} value={client.id}>{client.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="process-subject">Assunto</Label>
        <Input
          id="process-subject"
          value={values.subject}
          placeholder="Ex.: Revisão de contrato bancário"
          onChange={(event) => {
            onChange({ ...values, subject: event.target.value });
          }}
        />
      </div>
      <ProcessSelectFields values={values} onChange={onChange} />
<<<<<<< HEAD
      <ProcessCourtSelects values={values} onChange={onChange} />
=======
>>>>>>> feat/estrutura-e-telas-front
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="process-court">Vara / Comarca (fictícia)</Label>
          <Input
            id="process-court"
            value={values.court}
            onChange={(event) => {
              onChange({ ...values, court: event.target.value });
            }}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="process-responsible">Responsável</Label>
          <Input
            id="process-responsible"
            value={values.responsible}
            onChange={(event) => {
              onChange({ ...values, responsible: event.target.value });
            }}
          />
        </div>
      </div>
<<<<<<< HEAD
      <ProcessLegalFields values={values} onChange={onChange} />
    </div>
=======
    </>
>>>>>>> feat/estrutura-e-telas-front
  );
}
