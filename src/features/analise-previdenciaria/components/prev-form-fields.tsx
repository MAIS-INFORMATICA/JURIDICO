import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { PrevNumericFields } from "@/features/analise-previdenciaria/components/prev-numeric-fields";
import { BENEFIT_SPECIES, PREV_STATUSES } from "@/features/analise-previdenciaria/types";
import type { BenefitSpecies, PrevAnalysisStatus } from "@/features/analise-previdenciaria/types";
import type { ReactElement } from "react";

export interface PrevFormFieldsProps {
  readonly insuredName: string;
  readonly onInsuredNameChange: (value: string) => void;
  readonly species: BenefitSpecies;
  readonly onSpeciesChange: (value: BenefitSpecies) => void;
  readonly status: PrevAnalysisStatus;
  readonly onStatusChange: (value: PrevAnalysisStatus) => void;
  readonly years: string;
  readonly onYearsChange: (value: string) => void;
  readonly months: string;
  readonly onMonthsChange: (value: string) => void;
  readonly carencia: string;
  readonly onCarenciaChange: (value: string) => void;
  readonly rmi: string;
  readonly onRmiChange: (value: string) => void;
  readonly note: string;
  readonly onNoteChange: (value: string) => void;
}

function findSpecies(value: string): BenefitSpecies | undefined {
  return BENEFIT_SPECIES.find((item) => item === value);
}

function findStatus(value: string): PrevAnalysisStatus | undefined {
  return PREV_STATUSES.find((item) => item === value);
}

export function PrevFormFields(props: PrevFormFieldsProps): ReactElement {
  return (
    <div className="space-y-3">
      <div className="space-y-1">
        <Label htmlFor="prev-insured">Segurado (fictício)</Label>
        <Input
          id="prev-insured"
          value={props.insuredName}
          onChange={(event) => {
            props.onInsuredNameChange(event.target.value);
          }}
          placeholder="Ex.: Antônia Ferreira Lima"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label>Espécie do benefício</Label>
          <Select
            value={props.species}
            onValueChange={(value) => {
              const matched = findSpecies(value);
              if (matched !== undefined) {
                props.onSpeciesChange(matched);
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
          <Label>Status inicial</Label>
          <Select
            value={props.status}
            onValueChange={(value) => {
              const matched = findStatus(value);
              if (matched !== undefined) {
                props.onStatusChange(matched);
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

      <PrevNumericFields
        years={props.years}
        onYearsChange={props.onYearsChange}
        months={props.months}
        onMonthsChange={props.onMonthsChange}
        carencia={props.carencia}
        onCarenciaChange={props.onCarenciaChange}
        rmi={props.rmi}
        onRmiChange={props.onRmiChange}
      />

      <div className="space-y-1">
        <Label htmlFor="prev-note">Observações simuladas</Label>
        <Textarea
          id="prev-note"
          rows={2}
          value={props.note}
          onChange={(event) => {
            props.onNoteChange(event.target.value);
          }}
          placeholder="Resumo fictício de vínculos, PPP ou perícia..."
        />
      </div>
    </div>
  );
}
