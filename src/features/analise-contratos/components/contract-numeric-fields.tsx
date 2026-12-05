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
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="space-y-1">
          <Label htmlFor="ctr-rate">Taxa (% a.m.)</Label>
          <Input
            id="ctr-rate"
            value={values.appliedRate}
            onChange={(event) => {
              onFieldChange("appliedRate", event.target.value);
            }}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="ctr-ref">Ref. (% a.m.)</Label>
          <Input
            id="ctr-ref"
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
            }}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="ctr-fin">Financiado (R$)</Label>
          <Input
            id="ctr-fin"
            value={values.financedAmount}
            onChange={(event) => {
              onFieldChange("financedAmount", event.target.value);
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="space-y-1">
          <Label htmlFor="ctr-pot">Potencial (R$)</Label>
          <Input
            id="ctr-pot"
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
            }}
          />
        </div>
      </div>
    </div>
  );
}
