import type { ReactElement } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface LeadFilterSelectProps {
  readonly value: string;
  readonly ariaLabel: string;
  readonly placeholder: string;
  readonly allValue: string;
  readonly allLabel: string;
  readonly options: ReadonlyArray<string>;
  readonly onValueChange: (value: string) => void;
}

export function LeadFilterSelect({
  value,
  ariaLabel,
  placeholder,
  allValue,
  allLabel,
  options,
  onValueChange,
}: LeadFilterSelectProps): ReactElement {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger aria-label={ariaLabel} className="w-full min-w-0 flex-1 text-xs">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={allValue} className="text-xs">
          {allLabel}
        </SelectItem>
        {options.map((option) => (
          <SelectItem key={option} value={option} className="text-xs">
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
