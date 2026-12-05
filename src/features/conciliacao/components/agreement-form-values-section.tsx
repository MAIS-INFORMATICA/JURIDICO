import type { ReactElement } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { AgreementFormSectionProps } from "@/features/conciliacao/components/agreement-form-party-section";

export function AgreementFormValuesSection({
  draft,
  onChange,
}: AgreementFormSectionProps): ReactElement {
  return (
    <fieldset className="space-y-3 rounded-lg border border-border p-3.5">
      <legend className="px-1 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
        2. Valores, parcelamento e honorários
      </legend>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="space-y-1.5">
          <Label htmlFor="agr-claimed">Valor pretendido (R$)</Label>
          <Input
            id="agr-claimed"
            type="number"
            min="0"
            step="any"
            value={draft.claimedAmountText}
            onChange={(event) => {
              onChange({ claimedAmountText: event.target.value });
            }}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="agr-offer">Oferta atual/inicial (R$)</Label>
          <Input
            id="agr-offer"
            type="number"
            min="0"
            step="any"
            value={draft.currentOfferAmountText}
            onChange={(event) => {
              onChange({ currentOfferAmountText: event.target.value });
            }}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="agr-fees">Honorários sobre acordo (%)</Label>
          <Input
            id="agr-fees"
            type="number"
            min="0"
            max="100"
            step="any"
            value={draft.attorneyFeesPercentText}
            onChange={(event) => {
              onChange({ attorneyFeesPercentText: event.target.value });
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="agr-installments">Parcelamento (parcelas)</Label>
          <Input
            id="agr-installments"
            type="number"
            min="1"
            step="1"
            value={draft.installmentsCountText}
            onChange={(event) => {
              onChange({ installmentsCountText: event.target.value });
            }}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="agr-due-date">Previsão de pagamento</Label>
          <Input
            id="agr-due-date"
            placeholder="Ex.: 25/01/2027"
            value={draft.paymentDueDate}
            onChange={(event) => {
              onChange({ paymentDueDate: event.target.value });
            }}
          />
        </div>
      </div>
    </fieldset>
  );
}
