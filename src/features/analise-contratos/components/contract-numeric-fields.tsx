<<<<<<< HEAD
import type { ReactElement } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { RawContractFormValues } from "@/features/analise-contratos/contract-form-defaults";

export interface ContractNumericFieldsProps {
  readonly values: RawContractFormValues;
  readonly onFieldChange: <K extends keyof RawContractFormValues>(
    field: K,
    value: RawContractFormValues[K],
  ) => void;
}

export function ContractNumericFields({
  values,
  onFieldChange,
}: ContractNumericFieldsProps): ReactElement {
  return (
    <div className="space-y-3">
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
import { CONTRACT_MODALITIES, CONTRACT_RISKS } from "@/features/analise-contratos/types";
import type { ContractModality, ContractRisk } from "@/features/analise-contratos/types";
import type { ReactElement } from "react";

export interface ContractNumericFieldsProps {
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
}

function findModality(value: string): ContractModality | undefined {
  return CONTRACT_MODALITIES.find((item) => item === value);
}

function findRisk(value: string): ContractRisk | undefined {
  return CONTRACT_RISKS.find((item) => item === value);
}

export function ContractNumericFields(props: ContractNumericFieldsProps): ReactElement {
  return (
    <>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label>Modalidade</Label>
          <Select
            value={props.modality}
            onValueChange={(value) => {
              const matched = findModality(value);
              if (matched !== undefined) {
                props.onModalityChange(matched);
              }
            }}
          >
            <SelectTrigger aria-label="Modalidade do contrato">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CONTRACT_MODALITIES.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label>Grau de risco</Label>
          <Select
            value={props.risk}
            onValueChange={(value) => {
              const matched = findRisk(value);
              if (matched !== undefined) {
                props.onRiskChange(matched);
              }
            }}
          >
            <SelectTrigger aria-label="Risco contratual">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CONTRACT_RISKS.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

>>>>>>> feat/estrutura-e-telas-front
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="space-y-1">
          <Label htmlFor="ctr-rate">Taxa (% a.m.)</Label>
          <Input
            id="ctr-rate"
<<<<<<< HEAD
            value={values.appliedRate}
            onChange={(event) => {
              onFieldChange("appliedRate", event.target.value);
=======
            value={props.appliedRate}
            onChange={(event) => {
              props.onAppliedRateChange(event.target.value);
>>>>>>> feat/estrutura-e-telas-front
            }}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="ctr-ref">Ref. (% a.m.)</Label>
          <Input
            id="ctr-ref"
<<<<<<< HEAD
            value={values.referenceRate}
            onChange={(event) => {
              onFieldChange("referenceRate", event.target.value);
            }}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="ctr-cet">CET (% a.m.)</Label>
          <Input
            id="ctr-cet"
            value={values.cetRate}
            onChange={(event) => {
              onFieldChange("cetRate", event.target.value);
=======
            value={props.referenceRate}
            onChange={(event) => {
              props.onReferenceRateChange(event.target.value);
>>>>>>> feat/estrutura-e-telas-front
            }}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="ctr-fin">Financiado (R$)</Label>
          <Input
            id="ctr-fin"
<<<<<<< HEAD
            value={values.financedAmount}
            onChange={(event) => {
              onFieldChange("financedAmount", event.target.value);
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
=======
            value={props.financedAmount}
            onChange={(event) => {
              props.onFinancedAmountChange(event.target.value);
            }}
          />
        </div>
>>>>>>> feat/estrutura-e-telas-front
        <div className="space-y-1">
          <Label htmlFor="ctr-pot">Potencial (R$)</Label>
          <Input
            id="ctr-pot"
<<<<<<< HEAD
            value={values.revisionPotential}
            onChange={(event) => {
              onFieldChange("revisionPotential", event.target.value);
            }}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="ctr-inst-total">Total de parcelas</Label>
          <Input
            id="ctr-inst-total"
            value={values.installmentsTotal}
            onChange={(event) => {
              onFieldChange("installmentsTotal", event.target.value);
            }}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="ctr-inst-paid">Parcelas pagas</Label>
          <Input
            id="ctr-inst-paid"
            value={values.installmentsPaid}
            onChange={(event) => {
              onFieldChange("installmentsPaid", event.target.value);
            }}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="ctr-inst-value">Valor da parcela (R$)</Label>
          <Input
            id="ctr-inst-value"
            value={values.installmentValue}
            onChange={(event) => {
              onFieldChange("installmentValue", event.target.value);
=======
            value={props.revisionPotential}
            onChange={(event) => {
              props.onRevisionPotentialChange(event.target.value);
>>>>>>> feat/estrutura-e-telas-front
            }}
          />
        </div>
      </div>
<<<<<<< HEAD
    </div>
=======
    </>
>>>>>>> feat/estrutura-e-telas-front
  );
}
