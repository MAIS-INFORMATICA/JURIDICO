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
      <div className="space-y-1">
        <Label htmlFor="prev-years">Anos contrib.</Label>
        <Input
          id="prev-years"
          value={props.years}
          onChange={(event) => {
            props.onYearsChange(event.target.value);
          }}
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor="prev-months">Meses</Label>
        <Input
          id="prev-months"
          value={props.months}
          onChange={(event) => {
            props.onMonthsChange(event.target.value);
          }}
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor="prev-carencia">Carência (m)</Label>
        <Input
          id="prev-carencia"
          value={props.carencia}
          onChange={(event) => {
            props.onCarenciaChange(event.target.value);
          }}
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor="prev-rmi">RMI (R$)</Label>
        <Input
          id="prev-rmi"
          value={props.rmi}
          onChange={(event) => {
            props.onRmiChange(event.target.value);
          }}
        />
      </div>
    </div>
  );
}
