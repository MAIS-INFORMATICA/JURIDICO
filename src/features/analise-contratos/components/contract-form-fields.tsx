<<<<<<< HEAD
import type { ReactElement } from "react";
=======
>>>>>>> feat/estrutura-e-telas-front
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ContractNumericFields } from "@/features/analise-contratos/components/contract-numeric-fields";
<<<<<<< HEAD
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
=======
import type { ContractModality, ContractRisk } from "@/features/analise-contratos/types";
import type { ReactElement } from "react";

export interface ContractFormFieldsProps {
  readonly clientName: string;
  readonly onClientNameChange: (value: string) => void;
  readonly contractCode: string;
  readonly onContractCodeChange: (value: string) => void;
  readonly bankName: string;
  readonly onBankNameChange: (value: string) => void;
  readonly modality: ContractModality;
  readonly onModalityChange: (value: ContractModality) => void;
  readonly risk: ContractRisk;
  readonly onRiskChange: (value: ContractRisk) => void;
  readonly appliedRate: string;
  readonly onAppliedRateChange: (value: string) => void;
  readonly referenceRate: string;
  readonly onReferenceRateChange: (value: string) => void;
  readonly financedAmount: string;
  readonly onFinancedAmountChange: (value: string) => void;
  readonly revisionPotential: string;
  readonly onRevisionPotentialChange: (value: string) => void;
  readonly clauseTitle: string;
  readonly onClauseTitleChange: (value: string) => void;
  readonly note: string;
  readonly onNoteChange: (value: string) => void;
}

export function ContractFormFields(props: ContractFormFieldsProps): ReactElement {
>>>>>>> feat/estrutura-e-telas-front
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="ctr-client">Cliente (fictício)</Label>
          <Input
            id="ctr-client"
<<<<<<< HEAD
            value={values.clientName}
            onChange={(event) => {
              onFieldChange("clientName", event.target.value);
=======
            value={props.clientName}
            onChange={(event) => {
              props.onClientNameChange(event.target.value);
>>>>>>> feat/estrutura-e-telas-front
            }}
            placeholder="Ex.: Beatriz Almeida"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="ctr-code">Código do contrato</Label>
          <Input
            id="ctr-code"
<<<<<<< HEAD
            value={values.contractCode}
            onChange={(event) => {
              onFieldChange("contractCode", event.target.value);
=======
            value={props.contractCode}
            onChange={(event) => {
              props.onContractCodeChange(event.target.value);
>>>>>>> feat/estrutura-e-telas-front
            }}
            placeholder="Ex.: CCB-2026-9901"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="ctr-bank">Instituição fictícia</Label>
          <Input
            id="ctr-bank"
<<<<<<< HEAD
            value={values.bankName}
            onChange={(event) => {
              onFieldChange("bankName", event.target.value);
=======
            value={props.bankName}
            onChange={(event) => {
              props.onBankNameChange(event.target.value);
>>>>>>> feat/estrutura-e-telas-front
            }}
            placeholder="Ex.: Banco Horizonte S.A."
          />
        </div>
        <div className="space-y-1">
<<<<<<< HEAD
          <Label htmlFor="ctr-responsible">Advogado responsável</Label>
          <Input
            id="ctr-responsible"
            value={values.responsible}
            onChange={(event) => {
              onFieldChange("responsible", event.target.value);
            }}
            placeholder="Ex.: Dra. Helena Vasconcelos"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="ctr-contract-date">Data da contratação</Label>
          <Input
            id="ctr-contract-date"
            value={values.contractDate}
            onChange={(event) => {
              onFieldChange("contractDate", event.target.value);
            }}
            placeholder="DD/MM/AAAA"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="ctr-clause">Cláusula sinalizada</Label>
          <Input
            id="ctr-clause"
            value={values.clauseTitle}
            onChange={(event) => {
              onFieldChange("clauseTitle", event.target.value);
=======
          <Label htmlFor="ctr-clause">Cláusula sinalizada</Label>
          <Input
            id="ctr-clause"
            value={props.clauseTitle}
            onChange={(event) => {
              props.onClauseTitleChange(event.target.value);
>>>>>>> feat/estrutura-e-telas-front
            }}
          />
        </div>
      </div>

<<<<<<< HEAD
      <ContractSelectFields values={values} onFieldChange={onFieldChange} />
      <ContractNumericFields values={values} onFieldChange={onFieldChange} />
=======
      <ContractNumericFields
        modality={props.modality}
        onModalityChange={props.onModalityChange}
        risk={props.risk}
        onRiskChange={props.onRiskChange}
        appliedRate={props.appliedRate}
        onAppliedRateChange={props.onAppliedRateChange}
        referenceRate={props.referenceRate}
        onReferenceRateChange={props.onReferenceRateChange}
        financedAmount={props.financedAmount}
        onFinancedAmountChange={props.onFinancedAmountChange}
        revisionPotential={props.revisionPotential}
        onRevisionPotentialChange={props.onRevisionPotentialChange}
      />
>>>>>>> feat/estrutura-e-telas-front

      <div className="space-y-1">
        <Label htmlFor="ctr-note">Observações da simulação</Label>
        <Textarea
          id="ctr-note"
          rows={2}
<<<<<<< HEAD
          value={values.note}
          onChange={(event) => {
            onFieldChange("note", event.target.value);
=======
          value={props.note}
          onChange={(event) => {
            props.onNoteChange(event.target.value);
>>>>>>> feat/estrutura-e-telas-front
          }}
          placeholder="Anotações fictícias sobre encargos e revisão..."
        />
      </div>
    </div>
  );
}
