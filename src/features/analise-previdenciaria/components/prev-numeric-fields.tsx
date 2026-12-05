<<<<<<< HEAD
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
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
      <div className="space-y-1">
        <Label htmlFor="prev-age">Idade (anos)</Label>
        <Input
          id="prev-age"
          value={values.ageYears}
          onChange={(event) => {
            onFieldChange("ageYears", event.target.value);
          }}
        />
      </div>
=======
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { ReactElement } from "react";

export interface PrevNumericFieldsProps {
  readonly years: string;
  readonly onYearsChange: (value: string) => void;
  readonly months: string;
  readonly onMonthsChange: (value: string) => void;
  readonly carencia: string;
  readonly onCarenciaChange: (value: string) => void;
  readonly rmi: string;
  readonly onRmiChange: (value: string) => void;
}

export function PrevNumericFields(props: PrevNumericFieldsProps): ReactElement {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
>>>>>>> feat/estrutura-e-telas-front
      <div className="space-y-1">
        <Label htmlFor="prev-years">Anos contrib.</Label>
        <Input
          id="prev-years"
<<<<<<< HEAD
          value={values.years}
          onChange={(event) => {
            onFieldChange("years", event.target.value);
=======
          value={props.years}
          onChange={(event) => {
            props.onYearsChange(event.target.value);
>>>>>>> feat/estrutura-e-telas-front
          }}
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor="prev-months">Meses</Label>
        <Input
          id="prev-months"
<<<<<<< HEAD
          value={values.months}
          onChange={(event) => {
            onFieldChange("months", event.target.value);
=======
          value={props.months}
          onChange={(event) => {
            props.onMonthsChange(event.target.value);
>>>>>>> feat/estrutura-e-telas-front
          }}
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor="prev-carencia">Carência (m)</Label>
        <Input
          id="prev-carencia"
<<<<<<< HEAD
          value={values.carencia}
          onChange={(event) => {
            onFieldChange("carencia", event.target.value);
=======
          value={props.carencia}
          onChange={(event) => {
            props.onCarenciaChange(event.target.value);
>>>>>>> feat/estrutura-e-telas-front
          }}
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor="prev-rmi">RMI (R$)</Label>
        <Input
          id="prev-rmi"
<<<<<<< HEAD
          value={values.rmi}
          onChange={(event) => {
            onFieldChange("rmi", event.target.value);
=======
          value={props.rmi}
          onChange={(event) => {
            props.onRmiChange(event.target.value);
>>>>>>> feat/estrutura-e-telas-front
          }}
        />
      </div>
    </div>
  );
}
