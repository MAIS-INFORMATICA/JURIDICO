import type { ReactElement } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface SimulatorRangeFieldProps {
  readonly id: string;
  readonly label: string;
  readonly rangeAriaLabel: string;
  readonly inputAriaLabel: string;
  readonly min: number;
  readonly max: number;
  readonly value: number;
  readonly onChange: (nextValue: number) => void;
}

export function SimulatorRangeField({
  id,
  label,
  rangeAriaLabel,
  inputAriaLabel,
  min,
  max,
  value,
  onChange,
}: SimulatorRangeFieldProps): ReactElement {
  function handleRawChange(rawValue: string): void {
    const parsed = Number(rawValue);
    if (Number.isFinite(parsed)) {
      onChange(Math.min(max, Math.max(min, Math.round(parsed))));
    }
  }

  return (
    <div className="min-w-0 space-y-2">
      <Label htmlFor={id} className="block leading-snug text-xs">
        {label}
      </Label>
      <div className="flex items-center gap-3">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          aria-label={rangeAriaLabel}
          className="h-2 min-w-0 flex-1 cursor-pointer accent-primary"
          onChange={(event) => {
            handleRawChange(event.target.value);
          }}
        />
        <Input
          id={id}
          type="number"
          min={min}
          max={max}
          value={value}
          aria-label={inputAriaLabel}
          className="h-8 w-16 shrink-0 px-2 text-right text-xs tabular-nums"
          onChange={(event) => {
            handleRawChange(event.target.value);
          }}
        />
      </div>
    </div>
  );
}
