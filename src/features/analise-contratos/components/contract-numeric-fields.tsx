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

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="space-y-1">
          <Label htmlFor="ctr-rate">Taxa (% a.m.)</Label>
          <Input
            id="ctr-rate"
            value={props.appliedRate}
            onChange={(event) => {
              props.onAppliedRateChange(event.target.value);
            }}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="ctr-ref">Ref. (% a.m.)</Label>
          <Input
            id="ctr-ref"
            value={props.referenceRate}
            onChange={(event) => {
              props.onReferenceRateChange(event.target.value);
            }}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="ctr-fin">Financiado (R$)</Label>
          <Input
            id="ctr-fin"
            value={props.financedAmount}
            onChange={(event) => {
              props.onFinancedAmountChange(event.target.value);
            }}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="ctr-pot">Potencial (R$)</Label>
          <Input
            id="ctr-pot"
            value={props.revisionPotential}
            onChange={(event) => {
              props.onRevisionPotentialChange(event.target.value);
            }}
          />
        </div>
      </div>
    </>
  );
}
