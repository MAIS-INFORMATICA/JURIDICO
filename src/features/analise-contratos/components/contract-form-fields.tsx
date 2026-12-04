import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ContractNumericFields } from "@/features/analise-contratos/components/contract-numeric-fields";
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
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="ctr-client">Cliente (fictício)</Label>
          <Input
            id="ctr-client"
            value={props.clientName}
            onChange={(event) => {
              props.onClientNameChange(event.target.value);
            }}
            placeholder="Ex.: Beatriz Almeida"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="ctr-code">Código do contrato</Label>
          <Input
            id="ctr-code"
            value={props.contractCode}
            onChange={(event) => {
              props.onContractCodeChange(event.target.value);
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
            value={props.bankName}
            onChange={(event) => {
              props.onBankNameChange(event.target.value);
            }}
            placeholder="Ex.: Banco Horizonte S.A."
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="ctr-clause">Cláusula sinalizada</Label>
          <Input
            id="ctr-clause"
            value={props.clauseTitle}
            onChange={(event) => {
              props.onClauseTitleChange(event.target.value);
            }}
          />
        </div>
      </div>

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

      <div className="space-y-1">
        <Label htmlFor="ctr-note">Observações da simulação</Label>
        <Textarea
          id="ctr-note"
          rows={2}
          value={props.note}
          onChange={(event) => {
            props.onNoteChange(event.target.value);
          }}
          placeholder="Anotações fictícias sobre encargos e revisão..."
        />
      </div>
    </div>
  );
}
