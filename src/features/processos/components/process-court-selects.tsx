import type { ReactElement } from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type {
  CourtSystem,
  ProcessFormValues,
  ProcessInstance,
  ProcessPriority,
} from "@/features/processos/types";

const SYSTEM_OPTIONS: ReadonlyArray<CourtSystem> = ["PJe", "e-SAJ", "eproc", "Projudi"];
const INSTANCE_OPTIONS: ReadonlyArray<ProcessInstance> = ["1º Grau", "2º Grau", "Superior"];
const PRIORITY_OPTIONS: ReadonlyArray<ProcessPriority> = [
  "Normal",
  "Idoso (60+)",
  "Doença grave",
  "Urgente / Liminar",
];

export interface ProcessCourtSelectsProps {
  readonly values: ProcessFormValues;
  readonly onChange: (nextValues: ProcessFormValues) => void;
}

export function ProcessCourtSelects({
  values,
  onChange,
}: ProcessCourtSelectsProps): ReactElement {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      <div className="min-w-0 space-y-1.5">
        <Label>Sistema / Tribunal</Label>
        <Select
          value={values.courtSystem}
          onValueChange={(value) => {
            const matched = SYSTEM_OPTIONS.find((item) => item === value);
            if (matched !== undefined) {
              onChange({ ...values, courtSystem: matched });
            }
          }}
        >
          <SelectTrigger aria-label="Sistema do tribunal" className="w-full min-w-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SYSTEM_OPTIONS.map((item) => (<SelectItem key={item} value={item}>{item}</SelectItem>))}
          </SelectContent>
        </Select>
      </div>
      <div className="min-w-0 space-y-1.5">
        <Label>Instância</Label>
        <Select
          value={values.instance}
          onValueChange={(value) => {
            const matched = INSTANCE_OPTIONS.find((item) => item === value);
            if (matched !== undefined) {
              onChange({ ...values, instance: matched });
            }
          }}
        >
          <SelectTrigger aria-label="Instância do processo" className="w-full min-w-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {INSTANCE_OPTIONS.map((item) => (<SelectItem key={item} value={item}>{item}</SelectItem>))}
          </SelectContent>
        </Select>
      </div>
      <div className="min-w-0 space-y-1.5 sm:col-span-2">
        <Label>Prioridade legal</Label>
        <Select
          value={values.priority}
          onValueChange={(value) => {
            const matched = PRIORITY_OPTIONS.find((item) => item === value);
            if (matched !== undefined) {
              onChange({ ...values, priority: matched });
            }
          }}
        >
          <SelectTrigger aria-label="Prioridade do processo" className="w-full min-w-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PRIORITY_OPTIONS.map((item) => (<SelectItem key={item} value={item}>{item}</SelectItem>))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
