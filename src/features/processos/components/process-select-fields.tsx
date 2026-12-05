import type { ReactElement } from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ProcessFormValues, ProcessPhase, ProcessStatus } from "@/features/processos/types";
import type { AreaJuridica } from "@/features/shared/types";

const AREA_OPTIONS: ReadonlyArray<AreaJuridica> = ["Direito bancário", "Direito previdenciário"];
const PHASE_OPTIONS: ReadonlyArray<ProcessPhase> = [
  "Inicial",
  "Instrução",
  "Perícia",
  "Recursal",
  "Execução",
];
const STATUS_OPTIONS: ReadonlyArray<ProcessStatus> = [
  "Em andamento",
  "Concluso",
  "Suspenso",
  "Sentenciado",
  "Finalizado",
];

export interface ProcessSelectFieldsProps {
  readonly values: ProcessFormValues;
  readonly onChange: (nextValues: ProcessFormValues) => void;
}

export function ProcessSelectFields({
  values,
  onChange,
}: ProcessSelectFieldsProps): ReactElement {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div className="min-w-0 space-y-1.5">
        <Label>Área</Label>
        <Select
          value={values.area}
          onValueChange={(value) => {
            const matched = AREA_OPTIONS.find((item) => item === value);
            if (matched !== undefined) {
              onChange({ ...values, area: matched });
            }
          }}
        >
          <SelectTrigger aria-label="Área do processo" className="w-full min-w-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {AREA_OPTIONS.map((item) => (<SelectItem key={item} value={item}>{item}</SelectItem>))}
          </SelectContent>
        </Select>
      </div>
      <div className="min-w-0 space-y-1.5">
        <Label>Fase</Label>
        <Select
          value={values.phase}
          onValueChange={(value) => {
            const matched = PHASE_OPTIONS.find((item) => item === value);
            if (matched !== undefined) {
              onChange({ ...values, phase: matched });
            }
          }}
        >
          <SelectTrigger aria-label="Fase do processo" className="w-full min-w-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PHASE_OPTIONS.map((item) => (<SelectItem key={item} value={item}>{item}</SelectItem>))}
          </SelectContent>
        </Select>
      </div>
      <div className="min-w-0 space-y-1.5 sm:col-span-2">
        <Label>Status</Label>
        <Select
          value={values.status}
          onValueChange={(value) => {
            const matched = STATUS_OPTIONS.find((item) => item === value);
            if (matched !== undefined) {
              onChange({ ...values, status: matched });
            }
          }}
        >
          <SelectTrigger aria-label="Status do processo" className="w-full min-w-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {STATUS_OPTIONS.map((item) => (<SelectItem key={item} value={item}>{item}</SelectItem>))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
