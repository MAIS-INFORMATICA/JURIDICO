import type { ReactElement } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export interface ClientFilterSelectProps<T extends string> {
  readonly label: string;
  readonly placeholder: string;
  readonly value: T;
  readonly allLabel: string;
  readonly options: ReadonlyArray<T>;
  readonly widthClass?: string | undefined;
  readonly onChange: (value: T) => void;
}

export function ClientFilterSelect<T extends string>({
  label,
  placeholder,
  value,
  allLabel,
  options,
  widthClass = "",
  onChange,
}: ClientFilterSelectProps<T>): ReactElement {
  return (
    <Select
      value={value}
      onValueChange={(nextValue) => {
        const matched = options.find((option) => option === nextValue);
        if (matched !== undefined) {
          onChange(matched);
        }
      }}
    >
      <SelectTrigger aria-label={label} className={`h-9 w-full min-w-0 text-xs ${widthClass}`}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option} value={option}>
            {option === "all" ? allLabel : option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
