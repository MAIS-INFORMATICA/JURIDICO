import type { ReactElement } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { RawPrevFormValues } from "@/features/analise-previdenciaria/prev-validation";

export interface PrevNumericFieldsProps {
  readonly values: RawPrevFormValues;
  readonly onFieldChange: <K extends keyof RawPrevFormValues>(
    field: K,
    value: RawPrevFormValues[K],
  ) => void;
}

export function PrevNumericFields({
  values,
  onFieldChange,
}: PrevNumericFieldsProps): ReactElement {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-5">
      <div className="min-w-0 space-y-1">
        <Label htmlFor="prev-age">Idade (anos)</Label>
        <Input
          id="prev-age"
          value={values.ageYears}
          className="w-full min-w-0 tabular-nums"
          onChange={(event) => {
            onFieldChange("ageYears", event.target.value);
          }}
        />
      </div>
      <div className="min-w-0 space-y-1">
        <Label htmlFor="prev-years">Anos contrib.</Label>
        <Input
          id="prev-years"
          value={values.years}
          className="w-full min-w-0 tabular-nums"
          onChange={(event) => {
            onFieldChange("years", event.target.value);
          }}
        />
      </div>
      <div className="min-w-0 space-y-1">
        <Label htmlFor="prev-months">Meses</Label>
        <Input
          id="prev-months"
          value={values.months}
          className="w-full min-w-0 tabular-nums"
          onChange={(event) => {
            onFieldChange("months", event.target.value);
          }}
        />
      </div>
      <div className="min-w-0 space-y-1">
        <Label htmlFor="prev-carencia">Carência (m)</Label>
        <Input
          id="prev-carencia"
          value={values.carencia}
          className="w-full min-w-0 tabular-nums"
          onChange={(event) => {
            onFieldChange("carencia", event.target.value);
          }}
        />
      </div>
      <div className="min-w-0 space-y-1 sm:col-span-2 md:col-span-1">
        <Label htmlFor="prev-rmi">RMI (R$)</Label>
        <Input
          id="prev-rmi"
          value={values.rmi}
          className="w-full min-w-0 tabular-nums"
          onChange={(event) => {
            onFieldChange("rmi", event.target.value);
          }}
        />
      </div>
    </div>
  );
}
