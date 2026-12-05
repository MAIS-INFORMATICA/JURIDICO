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
import type { RawPrevFormValues } from "@/features/analise-previdenciaria/prev-validation";
import { INSURED_GENDERS } from "@/features/analise-previdenciaria/types";
import type { InsuredGender } from "@/features/analise-previdenciaria/types";

export interface PrevIdentityFieldsProps {
  readonly values: RawPrevFormValues;
  readonly onFieldChange: <K extends keyof RawPrevFormValues>(
    field: K,
    value: RawPrevFormValues[K],
  ) => void;
}

function findGender(value: string): InsuredGender | undefined {
  return INSURED_GENDERS.find((item) => item === value);
}

export function PrevIdentityFields({
  values,
  onFieldChange,
}: PrevIdentityFieldsProps): ReactElement {
  return (
    <>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1">
          <Label htmlFor="prev-insured">Segurado (fictício)</Label>
          <Input
            id="prev-insured"
            value={values.insuredName}
            className="w-full min-w-0"
            onChange={(event) => {
              onFieldChange("insuredName", event.target.value);
            }}
            placeholder="Ex.: Antônia Ferreira Lima"
          />
        </div>
        <div className="min-w-0 space-y-1">
          <Label htmlFor="prev-cpf">CPF mascarado (fictício)</Label>
          <Input
            id="prev-cpf"
            value={values.maskedCpf}
            className="w-full min-w-0 tabular-nums"
            onChange={(event) => {
              onFieldChange("maskedCpf", event.target.value);
            }}
            placeholder="Ex.: ***.000.111-**"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
        <div className="min-w-0 space-y-1">
          <Label htmlFor="prev-birth">Data de nascimento</Label>
          <Input
            id="prev-birth"
            value={values.birthDate}
            className="w-full min-w-0 tabular-nums"
            onChange={(event) => {
              onFieldChange("birthDate", event.target.value);
            }}
            placeholder="DD/MM/AAAA"
          />
        </div>
        <div className="min-w-0 space-y-1">
          <Label>Sexo</Label>
          <Select
            value={values.gender}
            onValueChange={(value) => {
              const matched = findGender(value);
              if (matched !== undefined) {
                onFieldChange("gender", matched);
              }
            }}
          >
            <SelectTrigger aria-label="Sexo do segurado" className="w-full min-w-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {INSURED_GENDERS.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="min-w-0 space-y-1 sm:col-span-2 md:col-span-1">
          <Label htmlFor="prev-nit">NIT / PIS (fictício)</Label>
          <Input
            id="prev-nit"
            value={values.nitPis}
            className="w-full min-w-0 tabular-nums"
            onChange={(event) => {
              onFieldChange("nitPis", event.target.value);
            }}
            placeholder="Ex.: 120.44012.18-7"
          />
        </div>
      </div>
    </>
  );
}
