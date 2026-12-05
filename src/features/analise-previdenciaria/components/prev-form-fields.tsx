import type { ReactElement } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PrevBenefitFields } from "@/features/analise-previdenciaria/components/prev-benefit-fields";
import { PrevIdentityFields } from "@/features/analise-previdenciaria/components/prev-identity-fields";
import { PrevNumericFields } from "@/features/analise-previdenciaria/components/prev-numeric-fields";
import type { RawPrevFormValues } from "@/features/analise-previdenciaria/prev-validation";

export interface PrevFormFieldsProps {
  readonly values: RawPrevFormValues;
  readonly onFieldChange: <K extends keyof RawPrevFormValues>(
    field: K,
    value: RawPrevFormValues[K],
  ) => void;
}

export function PrevFormFields({ values, onFieldChange }: PrevFormFieldsProps): ReactElement {
  return (
    <div className="space-y-3">
      <PrevIdentityFields values={values} onFieldChange={onFieldChange} />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1">
          <Label htmlFor="prev-nb">NB fictício (opcional)</Label>
          <Input
            id="prev-nb"
            value={values.nbNumber}
            className="w-full min-w-0 tabular-nums"
            onChange={(event) => {
              onFieldChange("nbNumber", event.target.value);
            }}
            placeholder="Ex.: 41/198.442.110-5"
          />
        </div>
        <div className="min-w-0 space-y-1">
          <Label htmlFor="prev-responsible">Responsável</Label>
          <Input
            id="prev-responsible"
            value={values.responsible}
            className="w-full min-w-0"
            onChange={(event) => {
              onFieldChange("responsible", event.target.value);
            }}
            placeholder="Ex.: Dra. Camila Duarte"
          />
        </div>
      </div>

      <PrevBenefitFields values={values} onFieldChange={onFieldChange} />
      <PrevNumericFields values={values} onFieldChange={onFieldChange} />

      <div className="min-w-0 space-y-1">
        <Label htmlFor="prev-note">Observações simuladas</Label>
        <Textarea
          id="prev-note"
          rows={2}
          value={values.note}
          className="w-full min-w-0"
          onChange={(event) => {
            onFieldChange("note", event.target.value);
          }}
          placeholder="Resumo fictício de vínculos, PPP ou perícia..."
        />
      </div>
    </div>
  );
}
