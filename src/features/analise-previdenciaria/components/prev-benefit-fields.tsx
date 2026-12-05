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
import { BENEFIT_SPECIES, PREV_STATUSES } from "@/features/analise-previdenciaria/types";
import type { BenefitSpecies, PrevAnalysisStatus } from "@/features/analise-previdenciaria/types";

export interface PrevBenefitFieldsProps {
  readonly values: RawPrevFormValues;
  readonly onFieldChange: <K extends keyof RawPrevFormValues>(
    field: K,
    value: RawPrevFormValues[K],
  ) => void;
}

function findSpecies(value: string): BenefitSpecies | undefined {
  return BENEFIT_SPECIES.find((item) => item === value);
}

function findStatus(value: string): PrevAnalysisStatus | undefined {
  return PREV_STATUSES.find((item) => item === value);
}

export function PrevBenefitFields({
  values,
  onFieldChange,
}: PrevBenefitFieldsProps): ReactElement {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label>Espécie do benefício</Label>
          <Select
            value={values.species}
            onValueChange={(value) => {
              const matched = findSpecies(value);
              if (matched !== undefined) {
                onFieldChange("species", matched);
              }
            }}
          >
            <SelectTrigger aria-label="Espécie do benefício">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {BENEFIT_SPECIES.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <Label>Status da análise</Label>
          <Select
            value={values.status}
            onValueChange={(value) => {
              const matched = findStatus(value);
              if (matched !== undefined) {
                onFieldChange("status", matched);
              }
            }}
          >
            <SelectTrigger aria-label="Status da análise">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PREV_STATUSES.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="space-y-1">
          <Label htmlFor="prev-der">DER simulada</Label>
          <Input
            id="prev-der"
            value={values.simulatedDer}
            onChange={(event) => {
              onFieldChange("simulatedDer", event.target.value);
            }}
            placeholder="DD/MM/AAAA"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="prev-dib">DIB estimada</Label>
          <Input
            id="prev-dib"
            value={values.dibSimulated}
            onChange={(event) => {
              onFieldChange("dibSimulated", event.target.value);
            }}
            placeholder="DD/MM/AAAA"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="prev-special">Tempo especial</Label>
          <Input
            id="prev-special"
            value={values.specialActivityTime}
            onChange={(event) => {
              onFieldChange("specialActivityTime", event.target.value);
            }}
            placeholder="Ex.: 4a 2m (ruído)"
          />
        </div>
      </div>
    </div>
  );
}
