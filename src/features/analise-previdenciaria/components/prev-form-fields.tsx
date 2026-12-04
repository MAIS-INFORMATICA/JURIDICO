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
import { Textarea } from "@/components/ui/textarea";
import { PrevBenefitFields } from "@/features/analise-previdenciaria/components/prev-benefit-fields";
import { PrevNumericFields } from "@/features/analise-previdenciaria/components/prev-numeric-fields";
import type { RawPrevFormValues } from "@/features/analise-previdenciaria/prev-validation";
import { INSURED_GENDERS } from "@/features/analise-previdenciaria/types";
import type { InsuredGender } from "@/features/analise-previdenciaria/types";

export interface PrevFormFieldsProps {
  readonly values: RawPrevFormValues;
  readonly onFieldChange: <K extends keyof RawPrevFormValues>(
    field: K,
    value: RawPrevFormValues[K],
  ) => void;
}

function findGender(value: string): InsuredGender | undefined {
  return INSURED_GENDERS.find((item) => item === value);
}

export function PrevFormFields({ values, onFieldChange }: PrevFormFieldsProps): ReactElement {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="prev-insured">Segurado (fictício)</Label>
          <Input
            id="prev-insured"
            value={values.insuredName}
            onChange={(event) => {
              onFieldChange("insuredName", event.target.value);
            }}
            placeholder="Ex.: Antônia Ferreira Lima"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="prev-cpf">CPF mascarado (fictício)</Label>
          <Input
            id="prev-cpf"
            value={values.maskedCpf}
            onChange={(event) => {
              onFieldChange("maskedCpf", event.target.value);
            }}
            placeholder="Ex.: ***.000.111-**"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="space-y-1">
          <Label htmlFor="prev-birth">Data de nascimento</Label>
          <Input
            id="prev-birth"
            value={values.birthDate}
            onChange={(event) => {
              onFieldChange("birthDate", event.target.value);
            }}
            placeholder="DD/MM/AAAA"
          />
        </div>
        <div className="space-y-1">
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
            <SelectTrigger aria-label="Sexo do segurado">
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
        <div className="space-y-1">
          <Label htmlFor="prev-nit">NIT / PIS (fictício)</Label>
          <Input
            id="prev-nit"
            value={values.nitPis}
            onChange={(event) => {
              onFieldChange("nitPis", event.target.value);
            }}
            placeholder="Ex.: 120.44012.18-7"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="prev-nb">NB fictício (opcional)</Label>
          <Input
            id="prev-nb"
            value={values.nbNumber}
            onChange={(event) => {
              onFieldChange("nbNumber", event.target.value);
            }}
            placeholder="Ex.: 41/198.442.110-5"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="prev-responsible">Responsável</Label>
          <Input
            id="prev-responsible"
            value={values.responsible}
            onChange={(event) => {
              onFieldChange("responsible", event.target.value);
            }}
            placeholder="Ex.: Dra. Camila Duarte"
          />
        </div>
      </div>

      <PrevBenefitFields values={values} onFieldChange={onFieldChange} />
      <PrevNumericFields values={values} onFieldChange={onFieldChange} />

      <div className="space-y-1">
        <Label htmlFor="prev-note">Observações simuladas</Label>
        <Textarea
          id="prev-note"
          rows={2}
          value={values.note}
          onChange={(event) => {
            onFieldChange("note", event.target.value);
          }}
          placeholder="Resumo fictício de vínculos, PPP ou perícia..."
        />
      </div>
    </div>
  );
}
