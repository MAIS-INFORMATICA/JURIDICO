import type { ReactElement } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { LeadFormSectionProps } from "@/features/captacao/components/lead-form-contact-section";
import { CAPTACAO_FEE_MODELS } from "@/features/captacao/constants";
import type { CaptacaoHonorarioModelo } from "@/features/captacao/types";

function resolveFeeModel(value: string): CaptacaoHonorarioModelo {
  return CAPTACAO_FEE_MODELS.find((item) => item === value) ?? "Êxito (%)";
}

export function LeadFormFeeSection({ draft, onChange }: LeadFormSectionProps): ReactElement {
  return (
    <fieldset className="min-w-0 space-y-3 rounded-lg border border-border p-3 sm:p-3.5">
      <legend className="px-1 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
        3. Potencial e honorários
      </legend>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="lead-value">Potencial (R$)</Label>
          <Input
            id="lead-value"
            type="number"
            min="0"
            step="any"
            className="w-full min-w-0"
            value={draft.estimatedText}
            onChange={(event) => {
              onChange({ estimatedText: event.target.value });
            }}
          />
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label>Modelo de honorários</Label>
          <Select
            value={draft.feeModel}
            onValueChange={(value) => {
              onChange({ feeModel: resolveFeeModel(value) });
            }}
          >
            <SelectTrigger aria-label="Modelo de honorários" className="w-full min-w-0 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CAPTACAO_FEE_MODELS.map((item) => (
                <SelectItem key={item} value={item} className="text-xs">{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="min-w-0 space-y-1.5">
        <Label htmlFor="lead-fee-note">Condições de honorários fictícias</Label>
        <Input
          id="lead-fee-note"
          className="w-full min-w-0"
          placeholder="Ex.: 30% sobre proveito econômico ao final"
          value={draft.feeProposalNote}
          onChange={(event) => {
            onChange({ feeProposalNote: event.target.value });
          }}
        />
      </div>
    </fieldset>
  );
}
