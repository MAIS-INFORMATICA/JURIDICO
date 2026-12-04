import { AlertCircle, CheckCircle2 } from "lucide-react";
import type { ReactElement } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatCnjNumber, stripCnjDigits, validateCnjNumber } from "@/features/shared/cnj";

export interface ProcessCnjFieldProps {
  readonly value: string;
  readonly onChange: (nextValue: string) => void;
}

export function ProcessCnjField({ value, onChange }: ProcessCnjFieldProps): ReactElement {
  const trimmedCnj = value.trim();
  const isCnjEmpty = trimmedCnj.length === 0;
  const isCnjValid = !isCnjEmpty && validateCnjNumber(trimmedCnj);

  return (
    <div className="space-y-1.5">
      <Label htmlFor="process-cnj">Número CNJ (validação módulo 97-10)</Label>
      <Input
        id="process-cnj"
        value={value}
        aria-invalid={!isCnjEmpty && !isCnjValid}
        placeholder="0000001-68.2026.8.26.0100"
        onChange={(event) => {
          const raw = event.target.value;
          const digits = stripCnjDigits(raw);
          const nextCnj = digits.length === 20 && raw === digits ? formatCnjNumber(raw) : raw;
          onChange(nextCnj);
        }}
        onBlur={() => {
          if (stripCnjDigits(value).length === 20) {
            onChange(formatCnjNumber(value));
          }
        }}
        className="font-mono text-xs"
      />
      {isCnjEmpty ? (
        <p className="text-[11px] text-muted-foreground">
          Informe os 20 dígitos do CNJ com ou sem máscara.
        </p>
      ) : isCnjValid ? (
        <p className="flex items-center gap-1.5 text-[11px] font-medium text-success">
          <CheckCircle2 size={13} />
          CNJ válido (dígito verificador confirmado).
        </p>
      ) : (
        <p className="flex items-center gap-1.5 text-[11px] font-medium text-destructive">
          <AlertCircle size={13} />
          Número CNJ inválido. Confira os 20 dígitos e o dígito verificador.
        </p>
      )}
    </div>
  );
}
