import type { ReactElement } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ContractNumericFields } from "@/features/analise-contratos/components/contract-numeric-fields";
import { ContractSelectFields } from "@/features/analise-contratos/components/contract-select-fields";
import type { RawContractFormValues } from "@/features/analise-contratos/contract-form-defaults";

export interface ContractFormFieldsProps {
  readonly values: RawContractFormValues;
  readonly onFieldChange: <K extends keyof RawContractFormValues>(
    field: K,
    value: RawContractFormValues[K],
  ) => void;
}

export function ContractFormFields({
  values,
  onFieldChange,
}: ContractFormFieldsProps): ReactElement {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1">
          <Label htmlFor="ctr-client">Cliente (fictício)</Label>
          <Input
            id="ctr-client"
            value={values.clientName}
            className="w-full min-w-0"
            onChange={(event) => {
              onFieldChange("clientName", event.target.value);
            }}
            placeholder="Ex.: Beatriz Almeida"
          />
        </div>
        <div className="min-w-0 space-y-1">
          <Label htmlFor="ctr-code">Código do contrato</Label>
          <Input
            id="ctr-code"
            value={values.contractCode}
            className="w-full min-w-0"
            onChange={(event) => {
              onFieldChange("contractCode", event.target.value);
            }}
            placeholder="Ex.: CCB-2026-9901"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1">
          <Label htmlFor="ctr-bank">Instituição fictícia</Label>
          <Input
            id="ctr-bank"
            value={values.bankName}
            className="w-full min-w-0"
            onChange={(event) => {
              onFieldChange("bankName", event.target.value);
            }}
            placeholder="Ex.: Banco Horizonte S.A."
          />
        </div>
        <div className="min-w-0 space-y-1">
          <Label htmlFor="ctr-responsible">Advogado responsável</Label>
          <Input
            id="ctr-responsible"
            value={values.responsible}
            className="w-full min-w-0"
            onChange={(event) => {
              onFieldChange("responsible", event.target.value);
            }}
            placeholder="Ex.: Dra. Helena Vasconcelos"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1">
          <Label htmlFor="ctr-contract-date">Data da contratação</Label>
          <Input
            id="ctr-contract-date"
            value={values.contractDate}
            className="w-full min-w-0 tabular-nums"
            onChange={(event) => {
              onFieldChange("contractDate", event.target.value);
            }}
            placeholder="DD/MM/AAAA"
          />
        </div>
        <div className="min-w-0 space-y-1">
          <Label htmlFor="ctr-clause">Cláusula sinalizada</Label>
          <Input
            id="ctr-clause"
            value={values.clauseTitle}
            className="w-full min-w-0"
            onChange={(event) => {
              onFieldChange("clauseTitle", event.target.value);
            }}
          />
        </div>
      </div>

      <ContractSelectFields values={values} onFieldChange={onFieldChange} />
      <ContractNumericFields values={values} onFieldChange={onFieldChange} />

      <div className="min-w-0 space-y-1">
        <Label htmlFor="ctr-note">Observações da simulação</Label>
        <Textarea
          id="ctr-note"
          rows={2}
          value={values.note}
          className="w-full min-w-0"
          onChange={(event) => {
            onFieldChange("note", event.target.value);
          }}
          placeholder="Anotações fictícias sobre encargos e revisão..."
        />
      </div>
    </div>
  );
}
