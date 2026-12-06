import type { ReactElement } from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { RawContractFormValues } from "@/features/analise-contratos/contract-form-defaults";
import {
  AMORTIZATION_SYSTEMS,
  CONTRACT_MODALITIES,
  CONTRACT_RISKS,
} from "@/features/analise-contratos/types";
import type {
  AmortizationSystem,
  ContractModality,
  ContractRisk,
} from "@/features/analise-contratos/types";

export interface ContractSelectFieldsProps {
  readonly values: RawContractFormValues;
  readonly onFieldChange: <K extends keyof RawContractFormValues>(
    field: K,
    value: RawContractFormValues[K],
  ) => void;
}

function findModality(value: string): ContractModality | undefined {
  return CONTRACT_MODALITIES.find((item) => item === value);
}

function findRisk(value: string): ContractRisk | undefined {
  return CONTRACT_RISKS.find((item) => item === value);
}

function findAmortization(value: string): AmortizationSystem | undefined {
  return AMORTIZATION_SYSTEMS.find((item) => item === value);
}

export function ContractSelectFields({
  values,
  onFieldChange,
}: ContractSelectFieldsProps): ReactElement {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div className="min-w-0 space-y-1">
        <Label>Modalidade</Label>
        <Select
          value={values.modality}
          onValueChange={(value) => {
            const matched = findModality(value);
            if (matched !== undefined) {
              onFieldChange("modality", matched);
            }
          }}
        >
          <SelectTrigger aria-label="Modalidade do contrato" className="w-full min-w-0">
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

      <div className="min-w-0 space-y-1">
        <Label>Grau de risco</Label>
        <Select
          value={values.risk}
          onValueChange={(value) => {
            const matched = findRisk(value);
            if (matched !== undefined) {
              onFieldChange("risk", matched);
            }
          }}
        >
          <SelectTrigger aria-label="Risco contratual" className="w-full min-w-0">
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

      <div className="min-w-0 space-y-1">
        <Label>Amortização</Label>
        <Select
          value={values.amortizationSystem}
          onValueChange={(value) => {
            const matched = findAmortization(value);
            if (matched !== undefined) {
              onFieldChange("amortizationSystem", matched);
            }
          }}
        >
          <SelectTrigger aria-label="Sistema de amortização" className="w-full min-w-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {AMORTIZATION_SYSTEMS.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
